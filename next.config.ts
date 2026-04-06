import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/models',
        destination: '/discover',
        permanent: true,
      },
      {
        source: '/unlock',
        destination: '/premium',
        permanent: true,
      },
      {
        source: '/unlock/timer',
        destination: '/premium',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
