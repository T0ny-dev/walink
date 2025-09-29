/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      {
        source: '/(.*)',
        destination: '/index.html',
        permanent: false,
      },
    ]
  },
}

module.exports = nextConfig
