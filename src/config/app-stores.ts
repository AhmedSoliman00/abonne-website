/**
 * Official mobile store URLs for the Abonne parent application.
 * Optional NEXT_PUBLIC_APP_STORE_URL / NEXT_PUBLIC_PLAY_STORE_URL env vars override defaults.
 */
export const APP_STORE_URL =
  process.env.NEXT_PUBLIC_APP_STORE_URL?.trim() ||
  'https://apps.apple.com/be/app/abonne/id6838021761?l=nl';

export const PLAY_STORE_URL =
  process.env.NEXT_PUBLIC_PLAY_STORE_URL?.trim() ||
  'https://play.google.com/store/apps/details?id=com.abonne.abonne&hl=en';
