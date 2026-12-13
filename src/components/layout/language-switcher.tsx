'use client';

import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Globe } from 'lucide-react';
import { usePathname, useRouter } from '@/i18n/navigation';
import type { Locale } from '@/types/domain';

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const t = useTranslations('nav');

  const nextLocale: Locale = locale === 'mr' ? 'en' : 'mr';

  function handleSwitch() {
    const query = searchParams.toString();
    const target = query ? `${pathname}?${query}` : pathname;
    router.replace(target, { locale: nextLocale });
  }

  return (
    <button
      type="button"
      onClick={handleSwitch}
      className="inline-flex min-h-9 items-center gap-1.5 border border-border-warm bg-ivory-warm/70 px-3 py-1.5 text-xs font-semibold text-cocoa transition-colors hover:border-terracotta hover:text-terracotta"
      aria-label={`Switch language to ${nextLocale === 'en' ? 'English' : 'Marathi'}`}
    >
      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{t('switchLanguage')}</span>
    </button>
  );
}
