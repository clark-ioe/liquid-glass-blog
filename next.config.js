/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {},

  swcMinify: true,
  compress: true,

  poweredByHeader: false,

  // Note: App Router doesn't use i18n config - we use middleware instead
};

module.exports = nextConfig;
