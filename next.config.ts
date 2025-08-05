import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Warning: This allows production builds to successfully complete even if
    // your project has type errors.
    ignoreBuildErrors: true,
  },
  // Cache-busting for Railway deployments
  experimental: {
    optimizePackageImports: false,
  },
  // Ensure proper asset handling
  generateBuildId: () => process.env.RAILWAY_GIT_COMMIT_SHA || Date.now().toString(),
};

export default nextConfig;
