export interface PricingData {
  id: string | number;
  company_id: string;
  service: any;
  origin: any;
  destination: any;
  pricing_schema: string;
  unit: string;
  price: number;
  min_weight?: number;
  sla: string;
  note: string;
  is_active: boolean;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  weight_ranges?: any[];
  routes?: any[];
}

export const pricingSchemaOptions: { label: string; value: string }[] = [
  { label: "Trip Base", value: "trip_base" },
  { label: "Weight Base", value: "weight_base" },
];

export const unitOptions: {
  label: string;
  value: string;
}[] = [
  { label: "Per Trip", value: "per_trip" },
  { label: "Per Kg", value: "per_kg" },
  { label: "Per M3", value: "per_m3" },
];