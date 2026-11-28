/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Old pages from the previous site, kept alive for existing links.
  async redirects() {
    return [
      { source: "/playkits", destination: "/kits", permanent: true },
      { source: "/donate", destination: "/give", permanent: true },
      { source: "/contact", destination: "/partners#inquire", permanent: true },
      { source: "/stories", destination: "/field-notes", permanent: true },
    ]
  },
}

export default nextConfig
