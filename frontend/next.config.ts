import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root to this folder (avoids picking up stray lockfiles higher up).
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
