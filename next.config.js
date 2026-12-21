/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        // Compatible baseline; script/style restrictions require a separate
        // nonce/hash policy and full browser regression testing.
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
      ],
    }];
  },
  async redirects() {
    return [
      { source: "/services", destination: "/academics", permanent: true },
      { source: "/projects", destination: "/news-and-events", permanent: true },
    ];
  },
};

module.exports = nextConfig;
