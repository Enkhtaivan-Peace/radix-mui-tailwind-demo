/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
    serverActions: true
  },
  images: {
    remotePatterns: [
        {
            protocol: 'https',
            hostname: 'flowbite.s3.amazonaws.com',
            port: '',
            pathname: '/docs/gallery/masonry/**',
        }
    ]
  }
}

module.exports = nextConfig