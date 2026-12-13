'use client';

import Image from 'next/image';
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
    <header className="border-border-warm bg-ivory/95 sticky top-0 z-40 border-b backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-1 px-3 py-2 sm:px-6 lg:px-8">
        <Link href="/" className="brand-link flex items-center gap-3" aria-label={t('brand.name')}>
          <span className="brand-seal">
            <Image src="/images/brand/bahar.png" alt="" width={158} height={166} unoptimized />
          </span>
          <span className="hidden flex-col md:flex">
            <span className="font-display text-cocoa text-xl font-semibold tracking-tight sm:text-2xl">
              {t('brand.name')}
            </span>
            <span className="text-cocoa-muted text-[0.64rem] tracking-widest uppercase">
              {t('brand.locationShort')}
            </span>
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
                className={`hover:text-terracotta text-sm font-medium transition-colors ${
                  isCurrent ? 'border-terracotta text-terracotta border-b-2 pb-0.5' : 'text-cocoa'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <Suspense fallback={<span className="text-cocoa-muted text-xs">...</span>}>
            <LanguageSwitcher />
          </Suspense>

          <Link
            href="/account"
            className="text-cocoa hover:text-terracotta inline-flex min-h-9 items-center gap-1.5 px-2 py-1.5 text-sm font-medium transition-colors"
            aria-label={t('nav.account')}
          >
            <User className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">{t('nav.account')}</span>
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="border-cocoa bg-cocoa text-ivory hover:bg-terracotta hover:border-terracotta inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm"
            aria-label={t('nav.cart')}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>{t('nav.cart')}</span>
            {totalCount > 0 ? (
              <span className="bg-gold text-cocoa ml-0.5 inline-flex min-w-5 items-center justify-center px-1.5 py-0.5 text-xs font-bold">
                {totalCount}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="text-cocoa inline-flex min-h-9 items-center justify-center p-2 lg:hidden"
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
          className="border-border-warm bg-ivory border-t px-4 py-4 lg:hidden"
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
