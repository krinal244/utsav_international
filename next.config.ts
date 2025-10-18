/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true, // needed for local images to render without config errors
  },
};

export default nextConfig;
