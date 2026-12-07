import type { NextConfig } from "next";
// STATIC_EXPORT=1 builds a plain static copy for previews; Vercel uses the normal build.
const staticExport = process.env.STATIC_EXPORT === "1";
const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
};
export default nextConfig;
