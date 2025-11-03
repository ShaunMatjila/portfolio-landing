import type { NextConfig } from "next";

const _nextConfig = {
  // Explicitly set the turbopack root to this project directory to avoid
  // Next.js inferring the workspace root incorrectly when multiple lockfiles exist.
  turbopack: {
    root: __dirname,
  },
} as unknown as NextConfig;

const nextConfig: NextConfig = _nextConfig;

export default nextConfig;
