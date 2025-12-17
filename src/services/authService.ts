import type { AdminCredentials, AuthState } from '../types';

const AUTH_KEY = 'begal_auth';
const ADMIN_KEY = 'begal_admin';

// Initialize default admin account
const initializeAdmin = (): void => {
    const existing = localStorage.getItem(ADMIN_KEY);
    if (!existing) {
        const defaultAdmin: AdminCredentials = {
            username: 'admin',
            password: 'admin123'
        };
        localStorage.setItem(ADMIN_KEY, JSON.stringify(defaultAdmin));
    }
};

// Login
export const login = (username: string, password: string): boolean => {
    initializeAdmin();
    const adminData = localStorage.getItem(ADMIN_KEY);

    if (!adminData) return false;

    const admin: AdminCredentials = JSON.parse(adminData);

    if (admin.username === username && admin.password === password) {
        const authState: AuthState = {
            isAuthenticated: true,
            username: username
        };
        localStorage.setItem(AUTH_KEY, JSON.stringify(authState));
        return true;
    }

    return false;
};

// Logout
export const logout = (): void => {
    localStorage.removeItem(AUTH_KEY);
};

// Check if authenticated
export const isAuthenticated = (): boolean => {
    const authData = localStorage.getItem(AUTH_KEY);
    if (!authData) return false;

    const authState: AuthState = JSON.parse(authData);
    return authState.isAuthenticated;
};

// Get current user
export const getCurrentUser = (): string | null => {
    const authData = localStorage.getItem(AUTH_KEY);
    if (!authData) return null;

    const authState: AuthState = JSON.parse(authData);
    return authState.username;
};
