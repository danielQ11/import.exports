import type { NextConfig } from "next";
import { hostname } from "os";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns:[
      {
        protocol: "https",
        hostname: "i.imgur.com"
      },
      {
        protocol: "https",
        hostname: "www.mandragorastore.com"
      },
      {
        protocol: "https",
        hostname: "boomshock.co"

      },
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
      },
       {
        protocol: "https",
        hostname: "http2.mlstatic.com",
      },
       {
        protocol: "https",
        hostname: "toysmart.co",
      },
      {
        protocol: "https",
        hostname: "cdnx.jumpseller.com"

      },
    ],
  },
};

export default nextConfig;