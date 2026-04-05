import { beforeEach,describe, expect, it, vi } from 'vitest';

import { handleTokenRefresh, isAuthEndpoint } from '@/services/apiAuth';
import AuthService from '@/services/AuthService';
import { useAuthStore } from '@/store/auth';
import { useUiStore } from '@/store/ui';

// --- Mocks ---
vi.mock('@/services/AuthService', () => ({
    default: { refreshToken: vi.fn() },
}));

vi.mock('@/store/auth', () => ({
    useAuthStore: vi.fn(),
}));

vi.mock('@/store/ui', () => ({
    useUiStore: vi.fn(),
}));

// --- Setup ---
const mockAuth = {
    token: 'old-token',
    refreshToken: 'refresh-token',
    clearTokens: vi.fn(),
    logoutAll: vi.fn(),
};

const mockUi = {
    notify: vi.fn(),
};

beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuthStore).mockReturnValue(mockAuth);
    vi.mocked(useUiStore).mockReturnValue(mockUi);
});

// --- isAuthEndpoint ---
describe('isAuthEndpoint', () => {
    it('returns true for refresh endpoint', () => {
        expect(isAuthEndpoint('/api/auth/token/refresh/')).toBe(true);
    });

    it('returns true for logout endpoint', () => {
        expect(isAuthEndpoint('/api/auth/logout/')).toBe(true);
    });

    it('returns false for other endpoints', () => {
        expect(isAuthEndpoint('/api/reports/')).toBe(false);
        expect(isAuthEndpoint('/api/auth/login/')).toBe(false);
    });
});

// --- handleTokenRefresh ---
describe('handleTokenRefresh', () => {
    const mockApi = vi.fn();
    const originalRequest = { headers: {} };

    it('refreshes token and retries original request on success', async () => {
        vi.mocked(AuthService.refreshToken).mockResolvedValueOnce({ data: { access: 'new-token' } });
        mockApi.mockResolvedValueOnce({ data: 'retried response' });

        const result = await handleTokenRefresh(originalRequest, mockApi);

        expect(AuthService.refreshToken).toHaveBeenCalledWith('refresh-token');
        expect(originalRequest.headers.Authorization).toBe('Bearer new-token');
        expect(mockApi).toHaveBeenCalledWith(originalRequest);
        expect(result).toEqual({ data: 'retried response' });
    });

    it('clears tokens and logs out on refresh failure', async () => {
        vi.mocked(AuthService.refreshToken).mockRejectedValueOnce(new Error('Refresh failed'));

        await expect(handleTokenRefresh(originalRequest, mockApi))
            .rejects.toThrow('Session expired');

        expect(mockAuth.clearTokens).toHaveBeenCalled();
        expect(mockAuth.logoutAll).toHaveBeenCalled();
        expect(mockUi.notify).toHaveBeenCalledWith({
            message: 'انتهت الجلسة، يرجى تسجيل الدخول',
            type: 'danger',
        });
    });

    it('shares a single refresh call for concurrent 401s', async () => {
        vi.mocked(AuthService.refreshToken).mockResolvedValue({ data: { access: 'new-token' } });
        mockApi.mockResolvedValue({ data: 'retried' });

        await Promise.all([
            handleTokenRefresh({ headers: {} }, mockApi),
            handleTokenRefresh({ headers: {} }, mockApi),
            handleTokenRefresh({ headers: {} }, mockApi),
        ]);

        // Only one actual refresh call despite three concurrent attempts
        expect(AuthService.refreshToken).toHaveBeenCalledTimes(1);
    });
});