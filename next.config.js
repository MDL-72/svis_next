/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/services", destination: "/academics", permanent: true },
      { source: "/projects", destination: "/news-and-events", permanent: true },
    ];
  },
};

module.exports = nextConfig;
