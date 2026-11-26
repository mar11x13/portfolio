import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  async rewrites() {
    return {
      /*
       * The portfolio is a fully static site that lives in /public
       * (index.html + styles.css + main.js + assets). Serve it at "/"
       * exactly as a static host would, so the files in /public are a
       * 1:1 deliverable for GitHub / Cloudflare Pages.
       */
      beforeFiles: [{ source: "/", destination: "/index.html" }],
    };
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
