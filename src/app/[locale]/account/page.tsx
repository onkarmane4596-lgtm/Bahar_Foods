import type { Metadata } from 'next';
import NextLink from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getServerSessionContext } from '@/features/auth/session';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('account');
  const session = await getServerSessionContext();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="border border-border-warm bg-white p-8">
        <h1 className="font-display text-3xl font-semibold text-cocoa">{t('title')}</h1>

        {session ? (
          <div className="mt-6 space-y-4 text-sm">
            <p className="text-cocoa-muted">
              {t('signedInAs')}: <strong className="text-cocoa">{session.email}</strong>
            </p>
            <p className="text-xs text-cocoa-muted">
              Roles: {session.roles.join(', ') || 'customer'}
            </p>
            {session.isAdmin ? (
              <NextLink
                href="/admin"
                className="inline-flex bg-terracotta px-5 py-2.5 text-xs font-semibold text-ivory"
              >
                Open Admin Dashboard
              </NextLink>
            ) : null}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            <p className="text-sm text-cocoa-muted">{t('signInPrompt')}</p>
            <NextLink
              href="/admin/login"
              className="inline-flex bg-cocoa px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-terracotta transition-colors"
            >
              {t('signIn')}
            </NextLink>
          </div>
        )}
      </div>
    </div>
  );
}
