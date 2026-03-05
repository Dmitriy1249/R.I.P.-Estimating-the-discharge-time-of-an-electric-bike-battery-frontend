import type { User } from '../services/generated/electrobikeApi';

const STORAGE_KEY = 'ebike.auth.snapshot';

export type AuthRole = 'guest' | 'user' | 'moderator';

export type AuthSnapshot = {
  username: string;
  role: AuthRole;
  savedAt: string;
};

export const saveAuthSnapshot = (user: User, role: AuthRole) => {
  if (!user.username) {
    return;
  }
  const snapshot: AuthSnapshot = {
    username: user.username,
    role,
    savedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
};

export const clearAuthSnapshot = () => {
  localStorage.removeItem(STORAGE_KEY);
};

