import type { NextConfig } from "next";

const backendUrl =
  process.env.BACKEND_URL?.replace(/\/+$/, "") ??
  (process.env.NODE_ENV === "development" ? "http://localhost:5000" : undefined);

const nextConfig: NextConfig = {
  async rewrites() {
    if (!backendUrl) {
      throw new Error("BACKEND_URL must be set to the backend deployment URL.");
    }

    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
