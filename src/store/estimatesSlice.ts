import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { BatteryEstimateList } from '../services/generated/electrobikeApi';
import { api } from '../services/apiClient';

type EstimatesState = {
  items: BatteryEstimateList[];
  status: 'idle' | 'loading' | 'failed';
  error: string | null;
  lastUpdated: string | null;
};

const initialState: EstimatesState = {
  items: [],
  status: 'idle',
  error: null,
  lastUpdated: null,
};

type EstimateFilters = {
  status?: string;
  formedFrom?: string;
  formedTo?: string;
};

export const fetchEstimates = createAsyncThunk(
  'estimates/fetchEstimates',
  async (filters: EstimateFilters, { rejectWithValue }) => {
    try {
      const query: Record<string, string> = {};
      if (filters.status) {
        query.status = filters.status;
      }
      if (filters.formedFrom) {
        query.formed_at__gte = filters.formedFrom;
      }
      if (filters.formedTo) {
        const endDate = new Date(filters.formedTo);
        endDate.setDate(endDate.getDate() + 1);
        query.formed_at__lt = endDate.toISOString().slice(0, 10);
      }
      const response = await api.request<BatteryEstimateList[]>({
        path: '/bike-charge/',
        method: 'GET',
        query,
        secure: true,
        format: 'json',
      });
      return response.data;
    } catch (error) {
      return rejectWithValue('Не удалось загрузить список заявок');
    }
  }
);

const estimatesSlice = createSlice({
  name: 'estimates',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEstimates.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchEstimates.fulfilled, (state, action) => {
        state.status = 'idle';
        state.items = action.payload;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchEstimates.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Ошибка загрузки списка заявок';
      });
  },
});

export default estimatesSlice.reducer;
