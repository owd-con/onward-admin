export interface RequestData {
  id: string;
  company_id: string;
  carrier_id: string;
  freight_terms_id?: string | null;

  service?: any;
  category?: any;

  code: string;
  delivery_type: string;
  type_category: "hazardous" | "perishable" | "oversized" | "liquid";
  type_category_detail?: any;

  origin?: any;
  origin_port?: any;
  destination?: any;
  destination_port?: any;

  container_quantity?: number;
  quantity_of_truck?: number;
  weight?: number;
  volume?: number;

  shipping_date: string; // ISO string dari time.Time
  note: string;

  associated_services?: any;

  status: "submmited" | "offered" | "accepted" | "rejected" | "closed";
  total_offers: number;
  is_shipper_accepted: boolean;
  is_carrier_accepted: boolean;
  by_units: boolean;

  created_at: string;
  created_by?: string;
  updated_at: string;
  updated_by?: string;

  freight_terms?: any;
  items?: any[];
  routes?: any[];
  offers?: any[];
}
