import { RidingMode, RidingModeFilters } from '../types';
import { mockRidingModes, filterMockRidingModes } from './mockData';

const API_BASE_URL = '/api';

async function fetchWithFallback<T>(
  url: string,
  mockData: T,
  mockFilter?: (data: T) => T
): Promise<T> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return Array.isArray(data) ? data : data;
  } catch (error) {
    console.warn('API request failed, using mock data:', error);
    if (mockFilter && typeof mockFilter === 'function') {
      return mockFilter(mockData);
    }
    return mockData;
  }
}

export async function fetchRidingModes(filters: RidingModeFilters = {}): Promise<RidingMode[]> {
  const params = new URLSearchParams();
  
  if (filters.name) {
    params.append('name', filters.name);
  }
  if (filters.average_speed_min !== undefined) {
    params.append('average_speed_min', filters.average_speed_min.toString());
  }
  if (filters.average_speed_max !== undefined) {
    params.append('average_speed_max', filters.average_speed_max.toString());
  }
  if (filters.status) {
    params.append('status', filters.status);
  } else {
    params.append('status', 'active');
  }

  const url = `${API_BASE_URL}/riding-modes/?${params.toString()}`;

  return fetchWithFallback(
    url,
    mockRidingModes,
    (modes) => filterMockRidingModes(modes, filters)
  );
}

export async function fetchRidingMode(id: number): Promise<RidingMode | null> {
  const url = `${API_BASE_URL}/riding-modes/${id}/`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('API request failed, using mock data:', error);
    const mockMode = mockRidingModes.find((mode) => mode.id === id);
    return mockMode || null;
  }
}


