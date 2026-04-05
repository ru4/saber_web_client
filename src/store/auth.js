import { defineStore } from 'pinia';

import router from '@/router';
import AuthService from "@/services/AuthService";

import { useReportsStore } from './reports';
import { useUiStore } from './ui';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: '',
        refreshToken: '',
        user: null,
    }),

    getters: {
        isLoggedIn: (state) => !!state.token,
        getUser: (state) => state.user,
        mustChangePassword: (state) => state.user?.must_change_password ?? false,
    },

    actions: {
        clearTokens() {
            this.token = '';
            this.refreshToken = '';
        },

        clearPasswordFlag() {
            if (this.user) this.user = { ...this.user, must_change_password: false };
        },

        handleForcedPassword() {
            this.user.must_change_password = true;
            router.push({ name: 'change_password' });
            const ui = useUiStore();
            ui.notify({ message: "يجب تغيير كلمة المرور للمتابعة", type: "danger" });
        },

        async finalizeLogin(authData) {
            this.token = authData.access;
            this.refreshToken = authData.refresh;
            this.user = authData.user;

            if (authData.user?.must_change_password) {
                this.handleForcedPassword();
            } else {
                router.push({ name: 'home' });
            }
        },

        async logout() {
            try {
                if (this.refreshToken) {
                    await AuthService.logout(this.refreshToken);
                }
            } catch {
                console.warn("Logout request failed, cleaning up local state anyway.");
            } finally {
                this.$reset();
            }
        },

        async logoutAll() {
            const reports = useReportsStore();
            const ui = useUiStore();

            await this.logout();
            reports.$reset();
            ui.$reset();
            localStorage.removeItem('saber-app-auth');

            if (router.currentRoute.value.name !== 'login') {
                await router.push({ name: 'login' });
            }
        },
    },

    persist: {
        key: 'saber-app-auth',
        storage: localStorage,
        paths: ['token', 'refreshToken', 'user'],
    },
});