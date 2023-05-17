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
        },
        {
          protocol: 'https',
          hostname: 'i.dummyjson.com',
          port: '',
          pathname: '/data/products/**',
      }
    ]
  }
}

module.exports = nextConfig