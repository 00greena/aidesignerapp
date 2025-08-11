/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client'],
  },
  images: {
    domains: [
      'images.unsplash.com',
      'res.cloudinary.com',
      'uploadthing.com',
      'vercel.app',
      'github.com',
      'avatars.githubusercontent.com'
    ],
  },
  env: {
    AI_GATEWAY_API_KEY: process.env.AI_GATEWAY_API_KEY,
  },
  webpack: (config) => {
    config.externals.push({
      'node:buffer': 'buffer',
      'node:util': 'util',
      'node:stream': 'stream',
    });
    return config;
  },
};

module.exports = nextConfig;
