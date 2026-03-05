import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type EstimateFiltersState = {
  status: string;
  formedFrom: string;
  formedTo: string;
  creator: string;
};

const initialState: EstimateFiltersState = {
  status: '',
  formedFrom: '',
  formedTo: '',
  creator: '',
};

const estimateFiltersSlice = createSlice({
  name: 'estimateFilters',
  initialState,
  reducers: {
    setEstimateStatusFilter(state, action: PayloadAction<string>) {
      state.status = action.payload;
    },
    setEstimateFormedFrom(state, action: PayloadAction<string>) {
      state.formedFrom = action.payload;
    },
    setEstimateFormedTo(state, action: PayloadAction<string>) {
      state.formedTo = action.payload;
    },
    setEstimateCreatorFilter(state, action: PayloadAction<string>) {
      state.creator = action.payload;
    },
    resetEstimateFilters(state) {
      state.status = '';
      state.formedFrom = '';
      state.formedTo = '';
      state.creator = '';
    },
  },
});

export const {
  setEstimateStatusFilter,
  setEstimateFormedFrom,
  setEstimateFormedTo,
  setEstimateCreatorFilter,
  resetEstimateFilters,
} = estimateFiltersSlice.actions;

export default estimateFiltersSlice.reducer;
