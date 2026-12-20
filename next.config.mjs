/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['three'],
  async redirects() {
    return [
      { source: '/projects', destination: '/#work', permanent: false },
      { source: '/what-we-do', destination: '/#work', permanent: false },
      { source: '/what-we-do/:slug', destination: '/#work', permanent: false },
      { source: '/get-involved', destination: '/#involved', permanent: false },
      { source: '/get-involved/donate', destination: '/#give', permanent: false },
      { source: '/ramadhan', destination: '/ramadhan-project', permanent: false },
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
