export interface RidingMode {
  id: number;
  name: string;
  description: string;
  average_speed: number;
  image_key: string | null;
  image_url: string | null;
  status: string;
  created_at: string;
}

export interface RidingModeFilters {
  name?: string;
  average_speed_min?: number;
  average_speed_max?: number;
  status?: string;
}


