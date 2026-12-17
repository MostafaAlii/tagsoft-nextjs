import { notFound } from 'next/navigation';
import { Cairo } from 'next/font/google';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { env } from '@/core/config/env';
import { languages } from '@/core/i18n/languages';
import { routing } from '@/core/i18n/routing';
import { ThemeScript } from '@/core/theme/ThemeScript';
import '@/styles/tokens.css';
import '@/styles/base.css';

const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-cairo' });

export const metadata = { title: env.appName };
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html className={cairo.variable} lang={locale} dir={languages.find((language) => language.code === locale)?.dir} suppressHydrationWarning>
      <body>
        <ThemeScript defaultTheme={env.defaultTheme} />
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}