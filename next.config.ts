import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // Type safety is enforced by the explicit tsc step in npm run build. This
  // bypasses Next's Windows worker spawn path, which can fail with EPERM.
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;