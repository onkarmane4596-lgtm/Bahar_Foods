import { useLocale, useTranslations } from 'next-intl';
import NextLink from 'next/link';
import { Link } from '@/i18n/navigation';
import { siteConfig } from '@/config/site';
import type { Locale } from '@/types/domain';

export function SiteFooter() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-warm bg-cocoa text-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-display text-2xl font-semibold text-ivory">{t('brand.name')}</p>
          <p className="mt-2 text-sm text-gold">{t('brand.tagline')}</p>
          <p className="mt-4 text-sm leading-relaxed text-ivory/80">
            {siteConfig.location[locale]}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-widest text-gold uppercase">
            {t('nav.shop')}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
            <li>
              <Link href="/shop" className="hover:text-gold transition-colors">
                {t('nav.shop')}
              </Link>
            </li>
            <li>
              <Link href="/shop?category=sweets" className="hover:text-gold transition-colors">
                {locale === 'mr' ? 'पारंपरिक मिठाई' : 'Traditional Sweets'}
              </Link>
            </li>
            <li>
              <Link href="/shop?category=namkeen" className="hover:text-gold transition-colors">
                {locale === 'mr' ? 'खमंग नमकीन' : 'Artisanal Namkeen'}
              </Link>
            </li>
            <li>
              <Link href="/shop?category=gift-hampers" className="hover:text-gold transition-colors">
                {locale === 'mr' ? 'गिफ्ट हॅम्पर्स' : 'Gift Hampers'}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-widest text-gold uppercase">
            {t('contact.heading')}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
            <li>
              <a href={siteConfig.contact.phoneHref} className="hover:text-gold transition-colors">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                {t('contact.instagram')}: {siteConfig.contact.instagramHandle}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                {t('contact.youtube')} (@baharhotelmayani)
              </a>
            </li>
            <li className="pt-2">
              <NextLink
                href="/admin"
                className="text-xs text-ivory/65 underline underline-offset-4 hover:text-gold"
              >
                {t('footer.adminLink')}
              </NextLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/15 px-4 py-5 text-center text-xs text-ivory/70">
        <p>
          © {year} {t('brand.name')}. {t('footer.rights')} • {t('footer.trademarkNote')}
        </p>
      </div>
    </footer>
  );
}
