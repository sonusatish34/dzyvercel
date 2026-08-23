/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/robots.txt",
        destination: "/api/robots",
      },
    ];
  },
  reactStrictMode: true,
  images: {
    qualities: [10, 25, 50, 75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ldcars.blr1.cdn.digitaloceanspaces.com",
      },
      {
        protocol: "https",
        hostname: "cdn.longdrivecars.com",
      },
      {
        protocol: "https",
        hostname: "d4b28jbnqso5g.cloudfront.net",
      },
    ],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    unoptimized: process.env.NODE_ENV === "development",
  },
  webpack: (config, { dev }) => {
    if (!dev) {
      config.cache = false; // Disables Webpack pack cache during production builds to fix ENOSPC
    }
    return config;
  },
};

export default nextConfig;