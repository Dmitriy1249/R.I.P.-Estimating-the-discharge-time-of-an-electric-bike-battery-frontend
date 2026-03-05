import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../services/generated/electrobikeApi';
import { clearAuthSnapshot, saveAuthSnapshot, type AuthRole } from '../utils/authStorage';
import { resetFilters } from './filtersSlice';
import { resetEstimateFilters } from './estimateFiltersSlice';
import { resetEstimateState } from './estimateSlice';

type AuthState = {
  user: User | null;
  role: AuthRole;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  initialized: boolean;
};

const initialState: AuthState = {
  user: null,
  role: 'guest',
  status: 'idle',
  error: null,
  initialized: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthLoading(state) {
      state.status = 'loading';
      state.error = null;
    },
    setAuthIdle(state) {
      state.status = 'idle';
      state.error = null;
    },
    setAuthError(state, action: PayloadAction<string>) {
      state.status = 'failed';
      state.error = action.payload;
    },
    setAuthUser(state, action: PayloadAction<{ user: User; role: AuthRole }>) {
      state.status = 'succeeded';
      state.user = action.payload.user;
      state.role = action.payload.role;
      state.error = null;
      saveAuthSnapshot(action.payload.user, action.payload.role);
      state.initialized = true;
    },
    setAuthProfile(state, action: PayloadAction<User>) {
      state.status = 'succeeded';
      state.user = action.payload;
      state.error = null;
      state.initialized = true;
    },
    setAuthInitialized(state) {
      state.initialized = true;
    },
    setGuest(state) {
      state.user = null;
      state.role = 'guest';
      state.status = 'idle';
      state.error = null;
      clearAuthSnapshot();
      state.initialized = true;
    },
  },
});

export const {
  setAuthLoading,
  setAuthIdle,
  setAuthError,
  setAuthUser,
  setAuthProfile,
  setAuthInitialized,
  setGuest,
} = authSlice.actions;
export default authSlice.reducer;

export const cleanupAuthState = (dispatch: (action: unknown) => void) => {
  dispatch(resetFilters());
  dispatch(resetEstimateFilters());
  dispatch(resetEstimateState());
  clearAuthSnapshot();
};
