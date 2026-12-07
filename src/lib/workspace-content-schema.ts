export const workspaceFields = {
  model: ["title", "description", "priceMnt", "image", "gallery", "brochure", "video"],
  news: ["title", "description", "image", "gallery", "video"],
  showroom: ["title", "description", "image", "gallery", "video"],
  offer: ["title", "description", "priceMnt", "image", "gallery", "brochure", "video"],
} as const;

export type WorkspaceKind = keyof typeof workspaceFields;
type Translation = Partial<Record<"mn" | "en", string>>;
export type WorkspaceEntry = {
  kind: WorkspaceKind;
  title?: Translation;
  description?: Translation;
  priceMnt?: number;
  image?: string;
  gallery?: string[];
  brochure?: string;
  video?: string | null;
};
export type WorkspaceSnapshot = { version: string; entries: Record<string, WorkspaceEntry> };

const maxSnapshotBytes = 2_000_000;
const siteOrigin = "https://sainmotors.mn";
const workspaceMediaOrigin = "https://jetour.mn";
const workspaceMediaPath = /^\/cms-media\/[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
const publicBlobHost = /^[a-z\d](?:[a-z\d-]*[a-z\d])?\.public\.blob\.vercel-storage\.com$/u;

function invalid(field: string): never {
  throw new Error(`Invalid workspace content (${field})`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function translated(value: unknown, field: "title" | "description"): Translation {
  if (!isRecord(value)) invalid(field);
  const entries = Object.entries(value);
  const maxLength = field === "title" ? 250 : 5000;
  if (!entries.length || entries.some(([locale, text]) =>
    (locale !== "mn" && locale !== "en") || typeof text !== "string" || !text.trim() || text.length > maxLength
  )) invalid(field);
  return Object.fromEntries(entries) as Translation;
}

function mediaUrl(value: unknown, field: "image" | "gallery" | "brochure" | "video"): string {
  if (typeof value !== "string" || value.length > 2000 || /[\u0000-\u0020\u007f\\?#]/u.test(value)
    || /%(?:2f|5c|25)/iu.test(value)) invalid(field);
  const relative = value.startsWith("/") && !value.startsWith("//");
  if (!relative && !value.startsWith("https://")) invalid(field);

  let url: URL;
  try {
    url = new URL(value, siteOrigin);
  } catch {
    invalid(field);
  }
  if (url.username || url.password || url.pathname.startsWith("//")) invalid(field);
  if (field === "video") {
    if (!/\.(?:mp4|webm)$/iu.test(url.pathname) || (!relative && (url.port || !publicBlobHost.test(url.hostname)))) invalid(field);
    return relative ? url.pathname : url.href;
  }
  const own = url.origin === siteOrigin || url.origin === "https://www.sainmotors.mn";
  if (!own && (url.origin !== workspaceMediaOrigin || !url.pathname.startsWith("/cms-media/"))) invalid(field);
  const canonicalMedia = url.origin === workspaceMediaOrigin && workspaceMediaPath.test(url.pathname);
  const extension = field === "brochure" ? /\.pdf$/iu : /\.(?:avif|gif|jpe?g|png|webp)$/iu;
  if (!canonicalMedia && !extension.test(url.pathname)) invalid(field);
  return own ? url.pathname : url.href;
}

export function parseWorkspaceSnapshot(value: unknown): WorkspaceSnapshot {
  if (!isRecord(value) || Object.keys(value).some(key => key !== "version" && key !== "entries")) invalid("snapshot");
  const { version, entries } = value;
  if (typeof version !== "string" || !version.trim() || version.length > 160) invalid("version");
  if (!isRecord(entries) || Object.keys(entries).length > 500) invalid("entries");

  const decoded = Object.entries(entries).map(([id, entry]): [string, WorkspaceEntry] => {
    if (!/^[a-z0-9][a-z0-9_-]{0,119}$/u.test(id) || !isRecord(entry)) invalid("entry");
    const { kind } = entry;
    if (typeof kind !== "string" || !Object.hasOwn(workspaceFields, kind)) invalid(`${id} kind`);
    const declaredKind = kind as WorkspaceKind;
    const allowed: readonly string[] = workspaceFields[declaredKind];
    if (Object.keys(entry).some(key => key !== "kind" && !allowed.includes(key))) invalid(`${id} fields`);

    const clean: WorkspaceEntry = { kind: declaredKind };
    if ("title" in entry) clean.title = translated(entry.title, "title");
    if ("description" in entry) clean.description = translated(entry.description, "description");
    if ("priceMnt" in entry) {
      if (typeof entry.priceMnt !== "number" || !Number.isSafeInteger(entry.priceMnt) || entry.priceMnt < 0) invalid("priceMnt");
      clean.priceMnt = entry.priceMnt;
    }
    if ("image" in entry) clean.image = mediaUrl(entry.image, "image");
    if ("brochure" in entry) clean.brochure = mediaUrl(entry.brochure, "brochure");
    if ("video" in entry) clean.video = entry.video === null ? null : mediaUrl(entry.video, "video");
    if ("gallery" in entry) {
      if (!Array.isArray(entry.gallery) || entry.gallery.length > 12) invalid("gallery");
      clean.gallery = [...new Set(entry.gallery.map(image => mediaUrl(image, "gallery")))];
    }
    return [id, clean];
  });

  return { version, entries: Object.fromEntries(decoded) };
}

export async function loadWorkspaceSnapshot(source: string | undefined, request: typeof fetch = fetch): Promise<WorkspaceSnapshot> {
  if (source === undefined) return { version: "bundled", entries: {} };

  let url: URL;
  try {
    url = new URL(source);
  } catch {
    throw new Error("WORKSPACE_CONTENT_URL must be an absolute URL");
  }
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.username || url.password || url.hash || (url.protocol !== "https:" && !(loopback && url.protocol === "http:"))) {
    throw new Error("WORKSPACE_CONTENT_URL must use HTTPS (HTTP is allowed for local development)");
  }

  let response: Response;
  try {
    response = await request(url, { cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10000) });
  } catch {
    throw new Error("WORKSPACE_CONTENT_URL could not be fetched");
  }
  if (!response.ok) throw new Error(`WORKSPACE_CONTENT_URL returned HTTP ${response.status}`);
  if (!response.body || Number(response.headers.get("content-length")) > maxSnapshotBytes) invalid("response size");

  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let json = "";
  let input: unknown;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxSnapshotBytes) {
        await reader.cancel();
        invalid("response size");
      }
      json += decoder.decode(value, { stream: true });
    }
    input = JSON.parse(json + decoder.decode());
  } catch {
    invalid("response body");
  }
  return parseWorkspaceSnapshot(input);
}
