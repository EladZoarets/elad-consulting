/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:locale(he|en)/talks/nobody-needed",
        destination: "/:locale/talks",
        permanent: true,
      },
      {
        source: "/:locale(he|en)/workshops/build-a-real-agent",
        destination: "/:locale/workshops",
        permanent: true,
      },
      {
        source: "/:locale(he|en)/programs/team-enablement",
        destination: "/:locale/programs",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
