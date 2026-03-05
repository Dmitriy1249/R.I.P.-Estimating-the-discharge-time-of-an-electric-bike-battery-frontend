import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FiltersState {
  name: string;
  average_speed_min: number | null;
  average_speed_max: number | null;
  status: string;
}

const initialState: FiltersState = {
  name: '',
  average_speed_min: null,
  average_speed_max: null,
  status: 'active',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setNameFilter: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },
    setSpeedMinFilter: (state, action: PayloadAction<number | null>) => {
      state.average_speed_min = action.payload;
    },
    setSpeedMaxFilter: (state, action: PayloadAction<number | null>) => {
      state.average_speed_max = action.payload;
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    },
    resetFilters: (state) => {
      state.name = '';
      state.average_speed_min = null;
      state.average_speed_max = null;
      state.status = 'active';
    },
  },
});

export const {
  setNameFilter,
  setSpeedMinFilter,
  setSpeedMaxFilter,
  setStatusFilter,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
