// src/app/[locale]/layout.tsx
import { NextIntlClientProvider } from 'next-intl';
import { routing } from '../../i18n/routing';
import { notFound } from 'next/navigation';
import { Locale } from '../../i18n/locales';

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  
  if (!routing.locales.includes(typedLocale)) {
    notFound();
  }

  const messages = await import(`../../messages/${typedLocale}.json`);

  return (
    <html lang={typedLocale}>
      <body>
        <NextIntlClientProvider locale={typedLocale} messages={messages.default}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
