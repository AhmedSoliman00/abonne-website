import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { TrackedCtaLink } from '@/components/analytics/TrackedCtaLink';
import { Globe } from 'lucide-react';

interface NavbarProps {
  locale: 'ar' | 'en';
  currentPath?: '/' | '/v2' | '/v3' | '/v4' | '/v5';
}

export async function Navbar({ locale, currentPath = '/' }: NavbarProps) {
  const t = await getTranslations({ locale, namespace: 'nav' });
  const targetLocale = locale === 'ar' ? 'en' : 'ar';

  return (
    <header className="sticky top-0 z-40 border-b border-[#2c4059]/10 bg-[#fcfaf8]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={currentPath}
          className="flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#FB6602]"
        >
          <div className="overflow-hidden rounded-xl shadow-sm">
            <Image
              src="/brand/ab-logo-orange.jpg"
              alt="Abonne"
              width={40}
              height={40}
              priority
              className="h-9 w-9 object-cover"
            />
          </div>
          <span className="text-lg font-black tracking-tight text-[#051D3F]">
            Abonne
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-semibold text-[#2c4059]/80 md:flex"
        >
          <a href="#problem" className="transition hover:text-[#FB6602]">
            {t('problem')}
          </a>
          <a href="#how-it-works" className="transition hover:text-[#FB6602]">
            {t('howItWorks')}
          </a>
          <a href="#benefits" className="transition hover:text-[#FB6602]">
            {t('benefits')}
          </a>
          <a href="#lead-guide" className="transition hover:text-[#FB6602]">
            {t('guide')}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* V1 / V2 preview switcher */}
          <div
            className="inline-flex items-center rounded-full border border-[#2c4059]/15 bg-white p-0.5 text-[11px] font-extrabold"
            aria-label="Design version"
          >
            <Link
              href="/"
              className={`rounded-full px-2.5 py-1 transition ${
                currentPath === '/'
                  ? 'bg-[#2c4059] text-white'
                  : 'text-[#2c4059]/70 hover:text-[#2c4059]'
              }`}
            >
              V1
            </Link>
            <Link
              href="/v2"
              className={`rounded-full px-2.5 py-1 transition ${
                currentPath === '/v2'
                  ? 'bg-[#ef7b3e] text-white'
                  : 'text-[#2c4059]/70 hover:text-[#ef7b3e]'
              }`}
            >
              V2
            </Link>
            <Link
              href="/v3"
              className={`rounded-full px-2.5 py-1 transition ${
                currentPath === '/v3'
                  ? 'bg-[#051D3F] text-white'
                  : 'text-[#2c4059]/70 hover:text-[#051D3F]'
              }`}
            >
              V3
            </Link>
            <Link
              href="/v4"
              className={`rounded-full px-2.5 py-1 transition ${
                currentPath === '/v4'
                  ? 'bg-[#FB6602] text-white'
                  : 'text-[#2c4059]/70 hover:text-[#FB6602]'
              }`}
            >
              V4
            </Link>
            <Link
              href="/v5"
              className={`rounded-full px-2.5 py-1 transition ${
                currentPath === '/v5'
                  ? 'bg-[#051D3F] text-white'
                  : 'text-[#2c4059]/70 hover:text-[#051D3F]'
              }`}
            >
              V5
            </Link>
          </div>

          <Link
            href={currentPath}
            locale={targetLocale}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#2c4059]/15 bg-white px-3 py-1.5 text-xs font-bold text-[#2c4059] transition hover:border-[#FB6602]/40 hover:text-[#FB6602]"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{t('switchLocale')}</span>
          </Link>

          <TrackedCtaLink
            href="/download"
            location="navbar"
            label={t('cta')}
            locale={locale}
            className="inline-flex items-center justify-center rounded-full bg-[#FB6602] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-[#FB6602]/30 transition hover:bg-[#e25b00] sm:px-5 sm:text-sm"
          >
            {t('cta')}
          </TrackedCtaLink>
        </div>
      </div>
    </header>
  );
}
