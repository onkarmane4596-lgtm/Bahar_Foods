'use client';

import { Suspense, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu, ShoppingBag, User, X } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { useCartStore } from '@/stores/cart-store';
import { LanguageSwitcher } from './language-switcher';

export function SiteHeader() {
  const t = useTranslations();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = useCartStore((s) => s.items);
  const setCartOpen = useCartStore((s) => s.setOpen);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/shop', label: t('nav.shop') },
    { href: '/#our-story', label: t('nav.story') },
    { href: '/#festive-gifting', label: t('nav.gifting') },
    { href: '/#contact', label: t('nav.contact') },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm bg-ivory/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex flex-col">
          <span className="font-display text-xl font-semibold tracking-tight text-cocoa sm:text-2xl">
            {t('brand.name')}
          </span>
          <span className="text-[0.7rem] tracking-widest text-cocoa-muted uppercase">
            {t('brand.locationShort')}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isCurrent = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={`text-sm font-medium transition-colors hover:text-terracotta ${
                  isCurrent
                    ? 'border-b-2 border-terracotta pb-0.5 text-terracotta'
                    : 'text-cocoa'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Suspense fallback={<span className="text-xs text-cocoa-muted">...</span>}>
            <LanguageSwitcher />
          </Suspense>

          <Link
            href="/account"
            className="inline-flex min-h-9 items-center gap-1.5 px-2.5 py-1.5 text-sm font-medium text-cocoa transition-colors hover:text-terracotta"
            aria-label={t('nav.account')}
          >
            <User className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t('nav.account')}</span>
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex min-h-9 items-center gap-1.5 border border-cocoa bg-cocoa px-3 py-1.5 text-xs font-semibold text-ivory transition-colors hover:bg-terracotta hover:border-terracotta sm:text-sm"
            aria-label={t('nav.cart')}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>{t('nav.cart')}</span>
            {totalCount > 0 ? (
              <span className="ml-0.5 inline-flex min-w-5 items-center justify-center bg-gold px-1.5 py-0.5 text-xs font-bold text-cocoa">
                {totalCount}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-9 items-center justify-center border border-border-warm p-2 text-cocoa lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-site-menu"
            aria-label={t('nav.menu')}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-site-menu"
          aria-label="Mobile"
          className="border-t border-border-warm bg-ivory px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const isCurrent =
                link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`block py-1.5 text-base font-medium ${
                      isCurrent ? 'text-terracotta underline underline-offset-4' : 'text-cocoa'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
