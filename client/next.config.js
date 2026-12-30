/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: __dirname },
  env: {
    apiBaseUrl: process.env.API_BASE_URL
  },
}

module.exports = nextConfig
