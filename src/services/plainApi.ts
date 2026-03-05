import axios from 'axios';
import { getApiBaseUrl } from '../config';

export const plainApi = axios.create({
  baseURL: getApiBaseUrl(),
  withCredentials: true,
});

