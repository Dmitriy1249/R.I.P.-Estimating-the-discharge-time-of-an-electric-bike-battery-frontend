import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import estimateFiltersReducer from './estimateFiltersSlice';
import estimateReducer from './estimateSlice';
import estimatesReducer from './estimatesSlice';
import filtersReducer from './filtersSlice';
import ridingModesReducer from './ridingModesSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    estimate: estimateReducer,
    estimates: estimatesReducer,
    estimateFilters: estimateFiltersReducer,
    filters: filtersReducer,
    ridingModes: ridingModesReducer,
  },
  // @ts-ignore
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
