/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ibb.co' ,
      },
    ],
  },
  // Configure static generation
  trailingSlash: false,
};

export default nextConfig;
