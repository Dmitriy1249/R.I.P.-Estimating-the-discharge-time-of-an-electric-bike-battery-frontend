import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RidingMode } from '../services/generated/electrobikeApi';

export type RidingModeFilters = {
  name?: string;
  average_speed_min?: number;
  average_speed_max?: number;
  status?: string;
};

type RidingModesState = {
  items: RidingMode[];
  current: RidingMode | null;
  status: 'idle' | 'loading' | 'failed';
  error: string | null;
};

const initialState: RidingModesState = {
  items: [],
  current: null,
  status: 'idle',
  error: null,
};

const ridingModesSlice = createSlice({
  name: 'ridingModes',
  initialState,
  reducers: {
    setRidingModesLoading(state) {
      state.status = 'loading';
      state.error = null;
    },
    setRidingModes(state, action: PayloadAction<RidingMode[]>) {
      state.status = 'idle';
      state.items = action.payload;
      state.error = null;
    },
    setRidingMode(state, action: PayloadAction<RidingMode | null>) {
      state.status = 'idle';
      state.current = action.payload;
      state.error = null;
    },
    setRidingModesError(state, action: PayloadAction<string>) {
      state.status = 'failed';
      state.error = action.payload;
    },
  },
});

export const {
  setRidingModesLoading,
  setRidingModes,
  setRidingMode,
  setRidingModesError,
} = ridingModesSlice.actions;

export default ridingModesSlice.reducer;
