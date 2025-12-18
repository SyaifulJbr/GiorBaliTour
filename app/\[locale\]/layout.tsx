import type { Metadata } from "next";
import { ReactNode } from "react";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";

const locales = ['en', 'id', 'zh', 'ko', 'ar', 'tr', 'ru', 'pt'];

export const metadata: Metadata = {
  title: "GiorBaliTour - Rental Mobil di Bali",
  description: "Layanan rental mobil terbaik di Bali dengan durasi 10 jam, termasuk sopir dan bensin.",
};

async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as string)) {
    notFound();
  }

  const messages = await getMessages();
  const direction = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={direction}>
      <body className="bg-cyber-darker text-white">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export default LocaleLayout;
