import { NextRequest, NextResponse } from 'next/server';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/config/app-stores';

export function GET(request: NextRequest) {
  const ua = (request.headers.get('user-agent') || '').toLowerCase();

  const isIos = /iphone|ipad|ipod/.test(ua);
  const isAndroid = /android/.test(ua);

  if (isIos && APP_STORE_URL) {
    return NextResponse.redirect(APP_STORE_URL, 307);
  }

  if (isAndroid && PLAY_STORE_URL) {
    return NextResponse.redirect(PLAY_STORE_URL, 307);
  }

  const localeCookie = request.cookies.get('NEXT_LOCALE')?.value;
  const locale = localeCookie === 'en' ? 'en' : 'ar';

  return NextResponse.redirect(new URL(`/${locale}/download`, request.url), 307);
}

