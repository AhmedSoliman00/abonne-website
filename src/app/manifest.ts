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
        src: '/brand/abonne-app-icon.webp',
        sizes: '512x512',
        type: 'image/webp',
      },
      {
        src: '/brand/og-whatsapp-square.jpg',
        sizes: '600x600',
        type: 'image/jpeg',
      },
      {
        src: '/brand/abonne_mini_logo.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}

