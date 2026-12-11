import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // STATIC_EXPORT=1 builds plain files into out/ for the edition archive.
  ...(process.env.STATIC_EXPORT
    ? { output: "export", trailingSlash: true }
    : { output: "standalone" }),
};

export default nextConfig;
