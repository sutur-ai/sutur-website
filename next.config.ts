import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  output: 'export',
  // Emits <route>/index.html, so GitHub Pages serves a page with and without a trailing slash.
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;
