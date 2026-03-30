import { createApp } from 'vue';
import { useUiStore } from '@/store/ui';
import App from './App.vue';

import { createPinia } from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';

import { createI18n } from 'vue-i18n';
import ar from './locales/ar.json'


// Plugins
import router from './router';
import VueClickAway from "vue3-click-away";

// Service
import api from './services/api';

const app = createApp(App);

// Initialize Pinia
const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

// Initialize i18n
const i18n = createI18n({
    legacy: false,
    locale: 'ar',
    globalInjection: false,
    messages: { ar },

});


app.use(pinia);
app.use(router);

app.config.errorHandler = (err) => {
    console.error("Captured:", err);
    const ui = useUiStore();
    ui.setGlobalCrash(true);
};

app.config.globalProperties.$axios = api;




// 3. Use pinia instead of store
app.use(i18n)
    .use(VueClickAway)
    .mount('#app');

window.addEventListener('unhandledrejection', (event) => {
    if (event.reason?.name === 'AxiosError') {
        event.preventDefault();
    }
});