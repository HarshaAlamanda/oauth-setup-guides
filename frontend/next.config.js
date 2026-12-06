/** @type {import('next').NextConfig} */
const isGHPages = process.env.GITHUB_PAGES === 'true';

const nextConfig = {
  output: isGHPages ? 'export' : undefined,
  basePath: isGHPages ? '/oauth-setup-guides' : '',
  trailingSlash: true,
  images: {
    unoptimized: isGHPages,
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },
  ...(!isGHPages && {
    async rewrites() {
      const target = process.env.API_PROXY_TARGET || 'http://127.0.0.1:8000';
      return [{ source: '/api/:path*', destination: `${target}/api/:path*` }];
    },
  }),
};

module.exports = nextConfig;

