import { useTranslations } from 'next-intl';

export function AnnouncementBar() {
  const t = useTranslations('announcement');

  return (
    <div className="bg-cocoa text-ivory border-b border-gold/25 px-4 py-2 text-center text-xs tracking-wide sm:text-sm">
      <p className="mx-auto max-w-5xl font-medium">{t('text')}</p>
    </div>
  );
}
