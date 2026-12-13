import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getFontVariablesClass } from '@/app/layout';

export const metadata: Metadata = {
  title: 'Admin | The Bahar Foods',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={getFontVariablesClass()}>
      <body className="min-h-dvh bg-ivory text-cocoa">{children}</body>
    </html>
  );
}
