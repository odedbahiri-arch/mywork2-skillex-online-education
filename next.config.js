/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // Webflow images are already optimized or handled locally
  },
};

module.exports = nextConfig;
