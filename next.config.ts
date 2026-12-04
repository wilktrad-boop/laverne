import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/equipe.html",
        destination: "/a-propos",
        permanent: true,
      },
      {
        source: "/thierrylaverne.html",
        destination: "/a-propos",
        permanent: true,
      },
      {
        source: "/blog/tybox-117-probleme",
        destination: "/energie-isolation",
        permanent: true,
      },
      {
        source: "/blog/eau-ecarlate-introuvable",
        destination: "/travaux-renovation",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
