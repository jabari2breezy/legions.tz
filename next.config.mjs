/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['three'],
  async redirects() {
    return [
      { source: '/projects', destination: '/what-we-do', permanent: true },
      { source: '/work', destination: '/about', permanent: true },
      { source: '/join', destination: '/get-involved/join', permanent: true },
      {
        source: '/volunteer',
        destination: '/get-involved/volunteer',
        permanent: true,
      },
      { source: '/about/story', destination: '/about#story', permanent: true },
      { source: '/about/values', destination: '/about#values', permanent: true },
      {
        source: '/about/how-were-run',
        destination: '/about#how-were-run',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
