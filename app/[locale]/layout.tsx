import type { ReactNode } from 'react';
import { preconnect } from 'react-dom';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { isLocale, routing } from '@/i18n/routing';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/sonner';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import { Metadata } from 'next';
import { Russo_One, Oswald, PT_Mono, IBM_Plex_Mono } from 'next/font/google';
import { BRAND, getAppUrl } from '@/lib/i18n/brand';

const russoOne = Russo_One({
  subsets: ['latin', 'cyrillic'],
  weight: '400',
  variable: '--font-russo',
  display: 'swap',
});

const oswald = Oswald({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
});

const ptMono = PT_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: '400',
  variable: '--font-pt-mono',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const TITLE = 'Drunken Arsenal — Shotwave tactical party game';
const DESCRIPTION =
  'Drunken Arsenal — military-themed novelty barware & party games. Premium gifting for tactical evenings.';

export const metadata: Metadata = {
  metadataBase: new URL(getAppUrl()),
  title: {
    default: TITLE,
    template: '%s | Drunken Arsenal',
  },
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: BRAND,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  preconnect('https://cdn.iubenda.com');

  const messages = await getMessages();

  const fontVars = `${russoOne.variable} ${oswald.variable} ${ptMono.variable} ${ibmPlexMono.variable}`;

  return (
    <html lang={locale} className={fontVars}>
      <body>
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Navigation />
          {children}
          <Footer />
          <Toaster />
        </NextIntlClientProvider>
        <Script
          id="iubenda-embed-loader"
          src="https://cdn.iubenda.com/iubenda.js"
          strategy="lazyOnload"
        />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
