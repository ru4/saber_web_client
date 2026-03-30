import { defineStore } from 'pinia';

export const useReportsStore = defineStore('reports', {
    state: () => ({
        reportPin: '',
    }),
    actions: {
        authReportPin(pin) {
            this.reportPin = pin;
        },
        resetPin() {
            this.reportPin = '';
        }
    },
    persist: {
        key: 'report-app-session',
        storage: sessionStorage,
        paths: ['reportPin'],
    },
});