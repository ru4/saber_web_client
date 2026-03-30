import AuthService from "@/services/AuthService";
import { useAuthStore } from "@/store/auth";
import { useUiStore } from "@/store/ui";

let refreshPromise = null;

export async function handleTokenRefresh(originalRequest, api) {
  const auth = useAuthStore();
  const ui = useUiStore();

  try {
    if (!refreshPromise) {
      refreshPromise = AuthService.refreshToken(auth.refreshToken)
        .finally(() => { refreshPromise = null; });
    }

    const res = await refreshPromise;
    auth.token = res.data.access;
    originalRequest.headers.Authorization = `Bearer ${auth.token}`;
    return api(originalRequest);

  } catch {
    auth.clearTokens();
    await auth.logoutAll();
    ui.notify({ message: "انتهت الجلسة، يرجى تسجيل الدخول", type: "danger" });
    return Promise.reject(new Error("Session expired"));
  }
}

export function isAuthEndpoint(url) {
  return (
    url.includes('/api/auth/token/refresh/') ||
    url.includes('/api/auth/logout/')
  );
}