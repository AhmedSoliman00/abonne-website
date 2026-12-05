import { NextRequest, NextResponse } from 'next/server';

export function GET(request: NextRequest) {
  const ua = (request.headers.get('user-agent') || '').toLowerCase();
  const appStoreUrl = process.env.NEXT_PUBLIC_APP_STORE_URL;
  const playStoreUrl = process.env.NEXT_PUBLIC_PLAY_STORE_URL;

  const isIos = /iphone|ipad|ipod/.test(ua);
  const isAndroid = /android/.test(ua);

  if (isIos && appStoreUrl) {
    return NextResponse.redirect(appStoreUrl, 307);
  }

  if (isAndroid && playStoreUrl) {
    return NextResponse.redirect(playStoreUrl, 307);
  }

  const localeCookie = request.cookies.get('NEXT_LOCALE')?.value;
  const locale = localeCookie === 'en' ? 'en' : 'ar';

  return NextResponse.redirect(new URL(`/${locale}/download`, request.url), 307);
}

