import type { NextConfig } from "next";
import path from "path";

// Load .env dari root monorepo

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname, "../../"),
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
};

export default nextConfig;
