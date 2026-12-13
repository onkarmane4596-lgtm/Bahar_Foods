import type { ReactNode } from 'react';
import {
  Cormorant_Garamond,
  Manrope,
  Mukta,
  Tiro_Devanagari_Marathi,
} from 'next/font/google';
import '@/styles/globals.css';

export const tiroMarathi = Tiro_Devanagari_Marathi({
  weight: ['400'],
  subsets: ['devanagari', 'latin'],
  variable: '--font-tiro-marathi',
  display: 'swap',
});

export const mukta = Mukta({
  weight: ['400', '500', '600', '700'],
  subsets: ['devanagari', 'latin'],
  variable: '--font-mukta',
  display: 'swap',
});

export const cormorant = Cormorant_Garamond({
  weight: ['500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const manrope = Manrope({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export function getFontVariablesClass() {
  return `${tiroMarathi.variable} ${mukta.variable} ${cormorant.variable} ${manrope.variable}`;
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
