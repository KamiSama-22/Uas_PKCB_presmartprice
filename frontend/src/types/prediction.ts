export interface PredictionRequest {
  brand: string;
  chipset: string;
  ram_gb: number;
  storage_gb: number;
  battery_mah: number;
  display_size: number;
  display_category: string;
  is_5g: number;

  prediction_days: number; // tambahkan
}

export interface PredictionResponse {
  model: string;
  predicted_price_idr: number;
  predicted_price_usd: number;
  prediction_days: number;
  explanation: string;
}