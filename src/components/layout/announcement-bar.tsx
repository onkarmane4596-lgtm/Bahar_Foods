import { useTranslations } from 'next-intl';

export function AnnouncementBar() {
  const t = useTranslations('announcement');

  return (
    <div className="flex items-center justify-center gap-5 bg-[#501b18] px-4 py-1.5 text-center text-sm text-[#ffe3ae]">
      <p lang="mr" className="hidden font-medium sm:block">
        ✧　{t('text')}　✧
      </p>
      <span className="text-xs">{t('preview')}</span>
    </div>
  );
}
