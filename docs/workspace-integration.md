# Sain Motors workspace integration

## Public content

Set `WORKSPACE_CONTENT_URL` as a server-side build environment variable on the Sain Motors Vercel project. The ordinary build fetches one published JSON snapshot and writes the result into the bilingual static export. Omitting the variable serves the bundled content. A bad response, unknown ID, or kind mismatch fails the build.

`/workspace-content.json` lists editable IDs, fields, labels, locale-relative paths, and each record’s `defaults` from the bundled site. Published overrides leave those defaults intact. Prefix each `path` with `/en` or `/mn`. `/workspace-version.json` reports the snapshot version in the active deployment. Both return `bundled` when the build uses the repository content.

The snapshot uses existing IDs as keys. For example:

```json
{
  "version": "publish-42",
  "entries": {
    "rely-r8": {
      "kind": "model",
      "title": { "en": "RELY R8" },
      "priceMnt": 69900000
    }
  }
}
```

Missing locales and fields fall back to the site's existing content. Publish a new snapshot after removing a draft override to restore its fallback. Use the workspace upload URL `https://jetour.mn/cms-media/<uuid>` for managed images and brochures. Existing media paths accept AVIF, GIF, JPEG, PNG, and WebP images and PDF brochures via root-relative links, Sain Motors HTTPS links, or HTTPS links under `https://jetour.mn/cms-media/`. Gallery updates accept up to 12 images. An empty array clears the editable gallery slot. Video accepts MP4 or WebM at a root-relative path or an HTTPS public Vercel Blob URL. Set `video` to `null` to hide the video in its editable placement.

| Kind | Public placement |
| --- | --- |
| `model` | Vehicle catalogue cards, brochure links, and editable profile media slots. The RELY R8 profile uses its published model price when supplied. |
| `news` | News cards and the article page. The description supplies the article summary. Gallery edits apply to the site’s article photo sections. |
| `showroom` | Location directory title, landmark text, and optional media. Street addresses remain the source for directions. |
| `offer` | The existing financing section, with the editable ID `financing`. The linked home-page card shares its image and title edits. |

## Lead source

Apply `supabase/migrations/20261207131800_read_workspace_leads.sql` on the Sain Motors Supabase project `uzffaelpmhwffcuiqgjq`, then deploy the `workspace-leads` Edge Function from this checkout. The internal RPC runs with invoker privileges. Only `service_role` receives execution permission, and the existing intake table access remains in place.

Generate a dedicated random token of at least 32 bytes and encode it as base64url or hex. Give the workspace server the raw token as `SAIN_WORKSPACE_TOKEN` and the Sain Supabase Edge Function its SHA-256 hex digest as `WORKSPACE_LEADS_TOKEN_SHA256`. Deployment packaging can set the `deploymentTokenSha256` constant in the function entry point when runtime secret configuration is unavailable. Keep the raw token in the workspace server environment. The checked-in entry point requires a configured digest before returning leads.

The workspace sends `GET https://uzffaelpmhwffcuiqgjq.supabase.co/functions/v1/workspace-leads` with `Authorization: Bearer <SAIN_WORKSPACE_TOKEN>`. The function uses its custom bearer verification, so deploy with the `verify_jwt = false` setting in `supabase/config.toml`.

| Query parameter | Value |
| --- | --- |
| `limit` | Integer from 1 to 100. Default 50. |
| `offset` | Integer from 0 to 1,000,000. Default 0. |
| `ids` | Up to 100 comma-separated UUIDs. |
| `from`, `to` | Zoned ISO timestamps at millisecond precision. `from` is inclusive and `to` is exclusive. |
| `model`, `branch` | Exact values, such as `R8` and `darkhan`. |
| `source` | `feedback` or `r8-test-drive`. |

The endpoint returns `{ "rows": [...], "total": 0 }`, where `total` reflects the filters before paging. Rows include `id`, `name`, `phone`, `model`, `branch`, `source`, `message`, `status`, and `createdAt`. Structured feedback messages beginning with `Sales enquiry:` or `Test drive:` supply the feedback model. Other feedback can have an empty model. R8 branch values use the lead city when available. Intake rows start at `new` and CRM status changes belong to the workspace.

The query orders newest first, with UUID and source as tie breakers. Use a fixed `to` value while paging a bounded export. For a connection test without loading incoming leads, authenticate with `ids=00000000-0000-0000-0000-000000000000` and expect `{ "rows": [], "total": 0 }`.
