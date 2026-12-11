import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { TrackedCtaLink } from '@/components/analytics/TrackedCtaLink';
import { Globe } from 'lucide-react';

interface NavbarProps {
  locale: 'ar' | 'en';
  currentPath?: '/' | '/institutions';
}

export async function Navbar({ locale, currentPath = '/' }: NavbarProps) {
  const t = await getTranslations({ locale, namespace: 'nav' });
  const targetLocale = locale === 'ar' ? 'en' : 'ar';

  return (
    <header className="sticky top-0 z-40 border-b border-[#2c4059]/10 bg-[#fcfaf8]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          dir="ltr"
          className="flex shrink-0 items-center gap-2 focus-visible:outline-2 focus-visible:outline-[#FB6602] sm:gap-2.5"
        >
          <div className="overflow-hidden rounded-xl shadow-sm">
            <Image
              src="/brand/ab-logo-orange.webp"
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              priority
              className="h-8 w-8 object-cover sm:h-9 sm:w-9"
            />
          </div>
          <span className="text-base font-black tracking-tight text-[#051D3F] sm:text-lg">
            Abonne
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-sm font-semibold text-[#2c4059]/80 md:flex"
        >
          <Link href="/#problem" className="transition hover:text-[#FB6602]">
            {t('problem')}
          </Link>
          <Link
            href="/#how-it-works"
            className="transition hover:text-[#FB6602]"
          >
            {t('howItWorks')}
          </Link>
          <Link href="/#benefits" className="transition hover:text-[#FB6602]">
            {t('benefits')}
          </Link>
          <Link href="/#lead-guide" className="transition hover:text-[#FB6602]">
            {t('guide')}
          </Link>
          <Link
            href="/institutions"
            className={`rounded-full px-3 py-1 font-extrabold transition ${
              currentPath === '/institutions'
                ? 'bg-[#051D3F] text-white'
                : 'text-[#051D3F] hover:bg-[#051D3F]/8 hover:text-[#FB6602]'
            }`}
          >
            {t('institutions')}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <Link
            href="/institutions"
            className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[11px] font-extrabold transition md:hidden ${
              currentPath === '/institutions'
                ? 'border-[#051D3F] bg-[#051D3F] text-white'
                : 'border-[#051D3F]/20 bg-white text-[#051D3F] hover:border-[#FB6602]/50 hover:text-[#FB6602]'
            }`}
          >
            {t('institutions')}
          </Link>

          <Link
            href={currentPath}
            locale={targetLocale}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#2c4059]/15 bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#2c4059] transition hover:border-[#FB6602]/40 hover:text-[#FB6602] sm:gap-1.5 sm:px-3 sm:text-xs"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{t('switchLocale')}</span>
          </Link>

          <TrackedCtaLink
            href="/download"
            location="navbar"
            label={t('cta')}
            locale={locale}
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#c74700] px-3 py-1.5 text-xs font-bold text-white shadow-sm shadow-[#c74700]/30 transition hover:bg-[#ad3d00] sm:px-5 sm:py-2 sm:text-sm"
          >
            <span className="sm:hidden">{t('ctaShort')}</span>
            <span className="hidden sm:inline">{t('cta')}</span>
          </TrackedCtaLink>
        </div>
      </div>
    </header>
  );
}
