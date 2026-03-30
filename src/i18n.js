import { createI18n } from 'vue-i18n'

/**
 * Vite version of loading locale files
 */
function loadLocaleMessages() {
  const locales = import.meta.glob('./locales/*.json', { eager: true })
  const messages = {}

  Object.keys(locales).forEach((key) => {
    const matched = key.match(/([A-Za-z0-9-_]+)\./i)
    if (matched && matched.length > 1) {
      const locale = matched[1]
      // In Vite, the 'eager: true' import returns the module directly
      messages[locale] = locales[key].default || locales[key]
    }
  })

  return messages
}

export default createI18n({
  legacy: false, // Set to false to use Composition API
  locale: import.meta.env.VITE_I18N_LOCALE || 'ar', // Or use import.meta.env.VITE_I18N_LOCALE
  fallbackLocale: import.meta.env.VITE_I18N_LOCALE || 'ar',
  messages: loadLocaleMessages()
})