import type { NextConfig } from "next";
import { loadWorkspaceSnapshot } from "./src/lib/workspace-content-schema";

const nextConfig: NextConfig = {
  distDir: process.env.SAIN_EXPORT_DIR ?? ".next",
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  experimental: {
    globalNotFound: true,
  },
};

export default async function configure() {
  const snapshot = await loadWorkspaceSnapshot(process.env.WORKSPACE_CONTENT_URL);
  return {
    ...nextConfig,
    env: { SAIN_WORKSPACE_PUBLIC_SNAPSHOT: JSON.stringify(snapshot) },
  } satisfies NextConfig;
}
