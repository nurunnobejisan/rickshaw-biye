import type { Metadata, Viewport } from 'next';
import {
  Amiri,
  Galada,
  Hind_Siliguri,
  Noto_Serif_Bengali,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { defaultWeddingConfig } from '@/config/wedding.config';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ['bengali'],
  weight: ['400', '600', '700'],
  variable: '--font-noto-serif-bengali',
  display: 'swap',
});

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind-siliguri',
  display: 'swap',
});

const galada = Galada({
  subsets: ['bengali', 'latin'],
  weight: ['400'],
  variable: '--font-galada',
  display: 'swap',
});

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});

export const metadata: Metadata = {
  title: defaultWeddingConfig.meta.siteTitle.bn,
  description: defaultWeddingConfig.meta.siteDescription.bn,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1B4332',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${plusJakarta.variable} ${notoSerifBengali.variable} ${hindSiliguri.variable} ${galada.variable} ${amiri.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
