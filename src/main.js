import { createPinia } from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';
import { createApp } from 'vue';
import VueClickAway from 'vue3-click-away';

import { useUiStore } from '@/store/ui';

import App from './App.vue';
import i18n from './i18n';
// Plugins
import router from './router';
// Service
import api from './services/api';

const app = createApp(App);

// Initialize Pinia
const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

app.use(pinia);
app.use(router);

app.config.errorHandler = (err) => {
  console.error('Captured:', err);
  const ui = useUiStore();
  ui.setGlobalCrash(true);
};

app.config.globalProperties.$axios = api;

// 3. Use pinia instead of store
app.use(i18n).use(VueClickAway).mount('#app');

window.addEventListener('unhandledrejection', (event) => {
  if (event.reason?.name === 'AxiosError') {
    event.preventDefault();
  }
});
