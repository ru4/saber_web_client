import { describe, it, expect, vi, beforeEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useAuthStore } from '@/store/auth';
import AuthService from '@/services/AuthService';
import { useUiStore } from '@/store/ui';
import { useReportsStore } from '@/store/reports';
import router from '@/router';

// --- Mocks ---
vi.mock('@/services/AuthService', () => ({
    default: { logout: vi.fn() },
}));

vi.mock('@/router', () => ({
    default: {
        push: vi.fn(),
        currentRoute: { value: { name: 'home' } },
    },
}));

vi.mock('@/store/ui', () => ({
    useUiStore: vi.fn(),
}));

vi.mock('@/store/reports', () => ({
    useReportsStore: vi.fn(),
}));

// --- Setup ---
const mockUi = {
    notify: vi.fn(),
    $reset: vi.fn(),
};

const mockReports = {
    $reset: vi.fn(),
};

// --- localStorage mock ---
const localStorageMock = (() => {
    let store = {};
    return {
        getItem: vi.fn((key) => store[key] ?? null),
        setItem: vi.fn((key, value) => { store[key] = value; }),
        removeItem: vi.fn((key) => { delete store[key]; }),
        clear: vi.fn(() => { store = {}; }),
    };
})();

Object.defineProperty(globalThis, 'localStorage', {
    value: localStorageMock,
    writable: true,
});

beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
    vi.mocked(useUiStore).mockReturnValue(mockUi);
    vi.mocked(useReportsStore).mockReturnValue(mockReports);
    router.currentRoute.value.name = 'home'; // ✅ reset route before each test
    localStorage.clear();                     // ✅ clear localStorage before each test
});

// --- Getters ---
describe('getters', () => {
    it('isLoggedIn is false when no token', () => {
        const auth = useAuthStore();
        expect(auth.isLoggedIn).toBe(false);
    });

    it('isLoggedIn is true when token exists', () => {
        const auth = useAuthStore();
        auth.token = 'some-token';
        expect(auth.isLoggedIn).toBe(true);
    });

    it('mustChangePassword defaults to false', () => {
        const auth = useAuthStore();
        expect(auth.mustChangePassword).toBe(false);
    });

    it('mustChangePassword reflects user flag', () => {
        const auth = useAuthStore();
        auth.user = { must_change_password: true };
        expect(auth.mustChangePassword).toBe(true);
    });

    it('getUser returns null when no user', () => {
        const auth = useAuthStore();
        expect(auth.getUser).toBeNull();
    });
});

// --- clearTokens ---
describe('clearTokens', () => {
    it('clears token and refreshToken', () => {
        const auth = useAuthStore();
        auth.token = 'abc';
        auth.refreshToken = 'xyz';
        auth.clearTokens();
        expect(auth.token).toBe('');
        expect(auth.refreshToken).toBe('');
    });
});

// --- clearPasswordFlag ---
describe('clearPasswordFlag', () => {
    it('sets must_change_password to false', () => {
        const auth = useAuthStore();
        auth.user = { must_change_password: true, name: 'test' };
        auth.clearPasswordFlag();
        expect(auth.user.must_change_password).toBe(false);
        expect(auth.user.name).toBe('test');
    });

    it('does nothing if no user', () => {
        const auth = useAuthStore();
        expect(() => auth.clearPasswordFlag()).not.toThrow();
    });
});

// --- handleForcedPassword ---
describe('handleForcedPassword', () => {
    it('sets flag, redirects, and notifies', () => {
        const auth = useAuthStore();
        auth.user = { must_change_password: false };
        auth.handleForcedPassword();

        expect(auth.user.must_change_password).toBe(true);
        expect(router.push).toHaveBeenCalledWith({ name: 'change_password' });
        expect(mockUi.notify).toHaveBeenCalledWith({
            message: 'يجب تغيير كلمة المرور للمتابعة',
            type: 'danger',
        });
    });
});

// --- finalizeLogin ---
describe('finalizeLogin', () => {
    it('sets token, refreshToken and user', async () => {
        const auth = useAuthStore();
        await auth.finalizeLogin({
            access: 'access-token',
            refresh: 'refresh-token',
            user: { name: 'Ahmed' },
        });
        expect(auth.token).toBe('access-token');
        expect(auth.refreshToken).toBe('refresh-token');
        expect(auth.user).toEqual({ name: 'Ahmed' });
    });

    it('redirects to home on normal login', async () => {
        const auth = useAuthStore();
        await auth.finalizeLogin({
            access: 'token',
            refresh: 'refresh',
            user: { must_change_password: false },
        });
        expect(router.push).toHaveBeenCalledWith({ name: 'home' });
    });

    it('calls handleForcedPassword when must_change_password is true', async () => {
        const auth = useAuthStore();
        auth.user = { must_change_password: false };
        await auth.finalizeLogin({
            access: 'token',
            refresh: 'refresh',
            user: { must_change_password: true },
        });
        expect(router.push).toHaveBeenCalledWith({ name: 'change_password' });
        expect(mockUi.notify).toHaveBeenCalled();
    });
});

// --- logout ---
describe('logout', () => {
    it('calls AuthService.logout with refreshToken', async () => {
        const auth = useAuthStore();
        auth.refreshToken = 'my-refresh';
        await auth.logout();
        expect(AuthService.logout).toHaveBeenCalledWith('my-refresh');
    });

    it('resets state even if logout request fails', async () => {
        vi.mocked(AuthService.logout).mockRejectedValueOnce(new Error('Network error'));
        const auth = useAuthStore();
        auth.token = 'token';
        auth.refreshToken = 'refresh';
        await auth.logout();
        expect(auth.token).toBe('');
        expect(auth.refreshToken).toBe('');
    });

    it('skips API call if no refreshToken', async () => {
        const auth = useAuthStore();
        auth.refreshToken = '';
        await auth.logout();
        expect(AuthService.logout).not.toHaveBeenCalled();
    });
});

// --- logoutAll ---

describe('logoutAll', () => {
    it('resets all stores and removes localStorage', async () => {
        // ✅ mock directly on the localStorage object jsdom provides
        localStorage.setItem('saber-app-auth', 'test');
        const auth = useAuthStore();
        await auth.logoutAll();

        expect(mockReports.$reset).toHaveBeenCalled();
        expect(mockUi.$reset).toHaveBeenCalled();
        expect(localStorage.getItem('saber-app-auth')).toBeNull();
    });

    it('redirects to login if not already there', async () => {
        const auth = useAuthStore();
        await auth.logoutAll();
        expect(router.push).toHaveBeenCalledWith({ name: 'login' });
    });

    it('does not redirect if already on login page', async () => {
        router.currentRoute.value.name = 'login'; // ✅ direct assignment, no vi.mocked()
        const auth = useAuthStore();
        await auth.logoutAll();
        expect(router.push).not.toHaveBeenCalled();
    });
});