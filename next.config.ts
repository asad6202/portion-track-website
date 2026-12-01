import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static `out/` for Netlify drag-drop / handoff deploy
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
