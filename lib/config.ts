import { getRequestConfig } from 'next-intl/server';

const locales = ['en', 'id', 'zh', 'ko', 'ar', 'tr', 'ru', 'pt'];

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as any)) {
    return {
      messages: (await import(`./messages/id.json`)).default,
    };
  }

  return {
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
