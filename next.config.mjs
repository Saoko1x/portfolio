/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [{ source: "/blog/:path*", destination: "/", permanent: true }];
  },
};

export default nextConfig;
