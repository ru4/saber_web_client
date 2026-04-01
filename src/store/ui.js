import { defineStore } from 'pinia';

export const useUiStore = defineStore('ui', {
    state: () => ({
        isLoading: false,
        isSubmitting: false,
        httpError: '',
        notification: null,
        hasCrashed: false,
    }),
    actions: {
        setSubmitting(status) {
            this.isSubmitting = status;
        },

        setLoading(status) {
            this.isLoading = status;
        },
        setError(error) {
            this.httpError = error;
        },
        notify(payload) {
            const message = typeof payload === 'string' ? payload : payload.message;
            const duration = payload.duration || 3000;

            this.notification = { message, type: payload.type || 'success' };

            setTimeout(() => {
                this.notification = null;
            }, duration);
        },
        setGlobalCrash(status) {
            this.hasCrashed = status;
            this.isLoading = false; // Stop any spinners if we crash
        },
        resetCrash() {
            this.hasCrashed = false;
            this.error = "";
        }
    }
});