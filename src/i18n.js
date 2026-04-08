import { createI18n } from 'vue-i18n';

function loadLocaleMessages() {
  const locales = import.meta.glob('./locales/*.json', { eager: true });
  const messages = {};

  for (const path in locales) {
    // This regex specifically looks for the filename between the last / and .json
    const matched = path.match(/\/([^/]+)\.json$/i);
    if (matched && matched.length > 1) {
      const locale = matched[1];

      // Vite's eager glob for JSON usually puts the data in .default
      // but sometimes it's the root object. This handles both.
      messages[locale] = locales[path].default || locales[path];
    }
  }

  return messages;
}

export default createI18n({
  legacy: false,
  locale: 'ar',
  fallbackLocale: 'ar',
  globalInjection: true, // help with template access
  messages: loadLocaleMessages(),
});
