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