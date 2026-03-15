import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    reactStrictMode: true, // Recommended for the `pages` directory, default in `app`.
    experimental:{
        turbopackFileSystemCacheForDev: true,
    }
};

export default nextConfig;
