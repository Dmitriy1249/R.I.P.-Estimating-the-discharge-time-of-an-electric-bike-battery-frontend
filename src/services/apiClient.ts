import { Api } from './generated/electrobikeApi';
import { getApiBaseUrl } from '../config';

export const api = new Api({
  baseURL: getApiBaseUrl(),
  withCredentials: true,
});

