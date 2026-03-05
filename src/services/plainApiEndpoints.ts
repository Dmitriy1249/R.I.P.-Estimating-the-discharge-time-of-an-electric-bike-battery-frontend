import type { RidingMode } from './generated/electrobikeApi';
import { plainApi } from './plainApi';

export type LoginPayload = {
  username: string;
  password: string;
};

export type RegisterPayload = {
  username: string;
  email?: string;
  password: string;
  first_name?: string;
  last_name?: string;
};

export type ProfilePayload = {
  email?: string;
  first_name?: string;
  last_name?: string;
  password?: string;
};

export const loginUser = (payload: LoginPayload) => {
  return plainApi.post('/users/login/', payload);
};

export const logoutUser = () => {
  return plainApi.post('/users/logout/');
};

export const registerUser = (payload: RegisterPayload) => {
  return plainApi.post('/users/register/', payload);
};

export const fetchProfile = () => {
  return plainApi.get('/users/me/');
};

export const updateProfile = (payload: ProfilePayload) => {
  return plainApi.put('/users/me/', payload);
};

export const fetchActiveSessions = () => {
  return plainApi.get('/users/active-sessions/');
};

export const fetchRidingModes = (params: {
  status?: string;
  name?: string;
  average_speed_min?: number;
  average_speed_max?: number;
}) => {
  return plainApi.get<RidingMode[]>('/riding-modes/', { params });
};

export const fetchRidingMode = (id: string | number) => {
  return plainApi.get<RidingMode>(`/riding-modes/${id}/`);
};
