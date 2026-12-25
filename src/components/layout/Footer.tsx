import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { StoreBadges } from '@/components/ui/StoreBadges';

interface FooterProps {
  locale: 'ar' | 'en';
}

export async function Footer({ locale }: FooterProps) {
  const t = await getTranslations({ locale, namespace: 'footer' });
  const navT = await getTranslations({ locale, namespace: 'nav' });

  return (
    <footer className="border-t border-[#051D3F]/10 bg-[#051D3F] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <div dir="ltr" className="inline-flex items-center gap-3">
              <div className="overflow-hidden rounded-2xl border border-white/15 shadow-md">
                <Image
                  src="/brand/ab-logo-orange.webp"
                  alt="Abonne"
                  width={52}
                  height={52}
                  className="h-12 w-12 object-cover"
                />
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                Abonne
              </span>
            </div>
            <p className="text-base font-bold text-white/90">{t('tagline')}</p>
            <StoreBadges
              location="footer"
              locale={locale}
              variant="dark"
              size="sm"
            />
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#ffa66b]">
              {t('productHeading')}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="/#problem" className="transition hover:text-white">
                  {navT('problem')}
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="transition hover:text-white"
                >
                  {navT('howItWorks')}
                </Link>
              </li>
              <li>
                <Link href="/#benefits" className="transition hover:text-white">
                  {navT('benefits')}
                </Link>
              </li>
              <li>
                <Link href="/download" className="transition hover:text-white">
                  {t('download')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#ffa66b]">
              {t('legalHeading')}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="/privacy" className="transition hover:text-white">
                  {t('privacy')}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-white">
                  {t('terms')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#ffa66b]">
              {t('schoolsHeading')}
            </h3>
            <Link
              href="/institutions"
              className="block rounded-2xl border border-white/15 bg-white/5 p-4 text-sm text-white/85 transition hover:border-[#FB6602]/60 hover:bg-white/10"
            >
              <p>{t('schoolsSoon')}</p>
              <p className="mt-2 text-xs font-extrabold text-[#ffa66b]">
                {t('schoolsCta')} →
              </p>
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/75 sm:text-start">
          {t('copyright', { year: new Date().getFullYear() })}
        </div>
      </div>
    </footer>
  );
}

