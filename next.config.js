/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async rewrites() {
    // Proxy /api/backend/* to the FastAPI backend so we avoid browser CORS issues.
    // Configure via NEXT_PUBLIC_API_BASE_URL. Defaults to the production Render URL.
    const base =
      process.env.NEXT_PUBLIC_API_BASE_URL ||
      "https://hybrid-xception-vessel-h5.onrender.com";
    return [
      {
        source: "/api/backend/:path*",
        destination: `${base}/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
