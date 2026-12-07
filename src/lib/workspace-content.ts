import type { Location } from "@/content/types";
import type { WorkspaceEntry, WorkspaceKind, WorkspaceSnapshot } from "./workspace-content-schema";

const snapshotText = process.env.SAIN_WORKSPACE_PUBLIC_SNAPSHOT;
export const workspaceSnapshot: WorkspaceSnapshot = snapshotText
  ? JSON.parse(snapshotText)
  : { version: "bundled", entries: {} };

export function workspaceEntry(kind: WorkspaceKind, id: string): WorkspaceEntry | undefined {
  const entry = workspaceSnapshot.entries[id];
  return entry?.kind === kind ? entry : undefined;
}

export function workspaceVideo(override: string | null | undefined, bundled?: string): string | undefined {
  return override === null ? undefined : override ?? bundled;
}

export function publishedShowroom(location: Location): Location {
  const published = location.kind === "showroom" ? workspaceEntry("showroom", location.id) : undefined;
  if (!published) return location;
  const { title, description, image, gallery, video } = published;
  return { ...location, name: { ...location.name, ...title }, publication: { description, image, gallery, video } };
}
