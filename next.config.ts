import path from 'node:path';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  ...(process.env.VERCEL ? {} : { outputFileTracingRoot: path.join(__dirname) }),
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  transpilePackages: ['three'],
  async headers() {
    const immutableCache = [
      {
        key: 'Cache-Control',
        value: 'public, max-age=31536000, immutable',
      },
    ];
    return [
      { source: '/images/:path*', headers: immutableCache },
      { source: '/models/:path*', headers: immutableCache },
      { source: '/brand/:path*', headers: immutableCache },
      { source: '/guides/:path*', headers: immutableCache },
    ];
  },
};

export default withNextIntl(nextConfig);

