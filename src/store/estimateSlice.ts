import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { BatteryEstimateDetail, RidingMode } from '../services/generated/electrobikeApi';
import { ContentType } from '../services/generated/electrobikeApi';
import { api } from '../services/apiClient';

type EstimateState = {
  current: BatteryEstimateDetail | null;
  draftId: number | null;
  cartCount: number;
  status: 'idle' | 'loading' | 'saving' | 'failed';
  error: string | null;
};

const initialState: EstimateState = {
  current: null,
  draftId: null,
  cartCount: 0,
  status: 'idle',
  error: null,
};

export const fetchEstimateById = createAsyncThunk(
  'estimate/fetchById',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await api.bikeCharge.bikeChargeRead(id);
      return response.data;
    } catch (error) {
      return rejectWithValue('Не удалось загрузить заявку');
    }
  }
);

export const fetchDraftFromCart = createAsyncThunk(
  'estimate/fetchDraftFromCart',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.request<{ bike_charge_id?: number; modes_count?: number }>({
        path: '/bike-charge/cart-icon/',
        method: 'GET',
        secure: true,
        format: 'json',
      });
      const draftId = response.data?.bike_charge_id ?? null;
      const cartCount = response.data?.modes_count ?? 0;
      if (draftId) {
        const detail = await api.bikeCharge.bikeChargeRead(draftId);
        return { detail: detail.data, draftId, cartCount };
      }
      return { detail: null, draftId: null, cartCount };
    } catch (error) {
      return rejectWithValue('Не удалось получить черновик');
    }
  }
);

export const addModeToDraft = createAsyncThunk(
  'estimate/addModeToDraft',
  async (mode: RidingMode, { rejectWithValue }) => {
    try {
      await api.ridingModes.ridingModesAddToEstimate(mode.id ?? 0, mode);
      const response = await api.request<{ bike_charge_id?: number; modes_count?: number }>({
        path: '/bike-charge/cart-icon/',
        method: 'GET',
        secure: true,
        format: 'json',
      });
      const draftId = response.data?.bike_charge_id ?? null;
      const cartCount = response.data?.modes_count ?? 0;
      if (draftId) {
        const detail = await api.bikeCharge.bikeChargeRead(draftId);
        return { detail: detail.data, draftId, cartCount };
      }
      return { detail: null, draftId: null, cartCount };
    } catch (error) {
      return rejectWithValue('Не удалось добавить режим в заявку');
    }
  }
);

export const updateEstimateFields = createAsyncThunk(
  'estimate/updateFields',
  async (
    payload: { id: number; trip_name?: string | null; elevation_change?: number | null },
    { getState, rejectWithValue }
  ) => {
    try {
      const state = getState() as { estimate: EstimateState };
      const current = state.estimate.current;
      const body: BatteryEstimateDetail = {
        ...(current || {}),
        trip_name: payload.trip_name ?? current?.trip_name ?? null,
        elevation_change: payload.elevation_change ?? current?.elevation_change ?? null,
      };
      const response = await api.bikeCharge.bikeChargeUpdateEstimate(payload.id, body);
      return response.data;
    } catch (error) {
      return rejectWithValue('Не удалось обновить заявку');
    }
  }
);

export const updateModeDistance = createAsyncThunk(
  'estimate/updateModeDistance',
  async (
    payload: { bikeChargeId: number; modeId: number; distance: number },
    { rejectWithValue }
  ) => {
    try {
      await api.request({
        path: `/bike-charge/${payload.bikeChargeId}/modes/${payload.modeId}/`,
        method: 'PUT',
        body: { distance: payload.distance },
        secure: true,
        type: ContentType.Json,
      });
      const response = await api.bikeCharge.bikeChargeRead(payload.bikeChargeId);
      return response.data;
    } catch (error) {
      return rejectWithValue('Не удалось обновить расстояние');
    }
  }
);

export const deleteModeFromEstimate = createAsyncThunk(
  'estimate/deleteModeFromEstimate',
  async (payload: { bikeChargeId: number; modeId: number }, { rejectWithValue }) => {
    try {
      await api.bikeCharge.bikeChargeModesDelete(
        payload.bikeChargeId.toString(),
        payload.modeId.toString()
      );
      const response = await api.bikeCharge.bikeChargeRead(payload.bikeChargeId);
      return response.data;
    } catch (error) {
      return rejectWithValue('Не удалось удалить режим');
    }
  }
);

export const deleteEstimate = createAsyncThunk(
  'estimate/deleteEstimate',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.bikeCharge.bikeChargeDeleteEstimate(id);
      return id;
    } catch (error) {
      return rejectWithValue('Не удалось удалить заявку');
    }
  }
);

export const formEstimate = createAsyncThunk(
  'estimate/formEstimate',
  async (id: number, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { estimate: EstimateState };
      const current = state.estimate.current;
      const response = await api.bikeCharge.bikeChargeForm(id, current || {});
      return response.data;
    } catch (error) {
      return rejectWithValue('Не удалось сформировать заявку');
    }
  }
);

export const moderateEstimate = createAsyncThunk(
  'estimate/moderateEstimate',
  async (payload: { id: number; status: 'completed' | 'rejected' }, { rejectWithValue }) => {
    try {
      const response = await api.bikeCharge.bikeChargeModerate(payload.id, {
        status: payload.status,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue('Не удалось изменить статус');
    }
  }
);

export const triggerAsyncCalculation = createAsyncThunk(
  'estimate/triggerAsyncCalculation',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.request({
        path: `/bike-charge/${id}/async-calc/`,
        method: 'POST',
        secure: true,
      });
      return true;
    } catch (error) {
      return rejectWithValue('Не удалось запустить асинхронный расчет');
    }
  }
);

const estimateSlice = createSlice({
  name: 'estimate',
  initialState,
  reducers: {
    resetEstimateState(state) {
      state.current = null;
      state.draftId = null;
      state.cartCount = 0;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEstimateById.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchEstimateById.fulfilled, (state, action) => {
        state.status = 'idle';
        state.current = action.payload;
        state.error = null;
        state.draftId = action.payload?.status === 'draft' ? action.payload.id ?? null : state.draftId;
        if (action.payload?.status === 'draft' && action.payload?.riding_modes) {
          state.cartCount = action.payload.riding_modes.length;
        }
      })
      .addCase(fetchEstimateById.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Ошибка загрузки заявки';
      })
      .addCase(fetchDraftFromCart.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDraftFromCart.fulfilled, (state, action) => {
        state.status = 'idle';
        state.current = action.payload.detail;
        state.draftId = action.payload.draftId;
        state.cartCount = action.payload.cartCount;
      })
      .addCase(fetchDraftFromCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Ошибка загрузки черновика';
      })
      .addCase(addModeToDraft.pending, (state) => {
        state.status = 'saving';
        state.error = null;
      })
      .addCase(addModeToDraft.fulfilled, (state, action) => {
        state.status = 'idle';
        state.current = action.payload.detail;
        state.draftId = action.payload.draftId;
        state.cartCount = action.payload.cartCount;
      })
      .addCase(addModeToDraft.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Ошибка добавления режима';
      })
      .addCase(updateEstimateFields.pending, (state) => {
        state.status = 'saving';
        state.error = null;
      })
      .addCase(updateEstimateFields.fulfilled, (state, action) => {
        state.status = 'idle';
        state.current = action.payload;
      })
      .addCase(updateEstimateFields.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Ошибка обновления заявки';
      })
      .addCase(updateModeDistance.pending, (state) => {
        state.status = 'saving';
        state.error = null;
      })
      .addCase(updateModeDistance.fulfilled, (state, action) => {
        state.status = 'idle';
        state.current = action.payload;
      })
      .addCase(updateModeDistance.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Ошибка обновления расстояния';
      })
      .addCase(deleteModeFromEstimate.pending, (state) => {
        state.status = 'saving';
        state.error = null;
      })
      .addCase(deleteModeFromEstimate.fulfilled, (state, action) => {
        state.status = 'idle';
        state.current = action.payload;
      })
      .addCase(deleteModeFromEstimate.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Ошибка удаления режима';
      })
      .addCase(deleteEstimate.pending, (state) => {
        state.status = 'saving';
        state.error = null;
      })
      .addCase(deleteEstimate.fulfilled, (state) => {
        state.status = 'idle';
        state.current = null;
        state.draftId = null;
        state.cartCount = 0;
      })
      .addCase(deleteEstimate.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Ошибка удаления заявки';
      })
      .addCase(formEstimate.pending, (state) => {
        state.status = 'saving';
        state.error = null;
      })
      .addCase(formEstimate.fulfilled, (state, action) => {
        state.status = 'idle';
        state.current = action.payload;
        state.draftId = action.payload?.status === 'draft' ? action.payload.id ?? null : null;
        if (action.payload?.status !== 'draft') {
          state.cartCount = 0;
        }
      })
      .addCase(formEstimate.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Ошибка формирования заявки';
      })
      .addCase(moderateEstimate.pending, (state) => {
        state.status = 'saving';
        state.error = null;
      })
      .addCase(moderateEstimate.fulfilled, (state, action) => {
        state.status = 'idle';
        state.current = action.payload;
      })
      .addCase(moderateEstimate.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Ошибка модерации';
      })
      .addCase(triggerAsyncCalculation.pending, (state) => {
        state.status = 'saving';
        state.error = null;
      })
      .addCase(triggerAsyncCalculation.fulfilled, (state) => {
        state.status = 'idle';
      })
      .addCase(triggerAsyncCalculation.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Ошибка запуска расчета';
      });
  },
});

export const { resetEstimateState } = estimateSlice.actions;
export default estimateSlice.reducer;
