import axios from "axios";
import { useAuthStore } from "@/store/auth";
import { useUiStore } from "@/store/ui";
import { formatErrorMessage } from "@/utils/errorHandlers";
import { calculateNotificationDuration } from "@/utils/notificationUtils";
import { handleTokenRefresh, isAuthEndpoint } from "@/services/apiAuth";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 10000,
});

api.interceptors.request.use((config) => {
    const auth = useAuthStore();
    const ui = useUiStore();

    if (config.showLoading !== false) ui.setLoading(true);
    ui.setError("");
    if (auth.token) config.headers.Authorization = `Bearer ${auth.token}`;
    config.headers["Accept-Language"] = "ar";

    return config;
});

api.interceptors.response.use(
    (response) => {
        useUiStore().setLoading(false);
        return response;
    },
    async (error) => {
        const auth = useAuthStore();
        const ui = useUiStore();
        const originalRequest = error.config;

        ui.setLoading(false);

        if (!error.response) {
            ui.notify({ message: "انقطع الاتصال بالخادم", type: "danger" });
            return Promise.reject(error);
        }

        const { status, data } = error.response;

        if (status === 403 && data?.must_change_password) {
            auth.handleForcedPassword();
            return Promise.reject(error);
        }

        if (status === 401 && !originalRequest._retry && !isAuthEndpoint(originalRequest.url)) {
            originalRequest._retry = true;
            return handleTokenRefresh(originalRequest, api);
        }

        if (status === 401 || status === 403) {
            await auth.logoutAll();
            ui.notify({ message: "انتهت الجلسة أو غير مصرح لك", type: "danger" });
            return Promise.reject(error);
        }

        const msg = status >= 500
            ? "خطأ داخلي في الخادم (500)"
            : formatErrorMessage(data);

        ui.notify({ message: msg, type: "danger", duration: calculateNotificationDuration(msg) });
        return Promise.reject(error);
    }
);

export default api;