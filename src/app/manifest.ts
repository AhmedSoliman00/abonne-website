import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Abonne — Live School & Club Bus Tracking',
    short_name: 'Abonne',
    description:
      'Live school & club bus tracking, 5-minute arrival alerts, and instant safe check-in confirmations for parents.',
    start_url: '/ar',
    display: 'standalone',
    background_color: '#051D3F',
    theme_color: '#FB6602',
    icons: [
      {
        src: '/brand/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/brand/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}

