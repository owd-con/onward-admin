// TypeScript interface untuk Order
export interface OrderData {
  id: string;
  company: any;
  reff_id?: string | null;

  customer?: any;
  vendor?: any;

  code: string;
  delivery_type: string;

  rate_id?: string | null;
  request_id?: string | null;
  request_offer_id?: string | null;

  service?: any;
  freight_terms_id?: string | null;
  category?: any;

  type_category: "hazardous" | "perishable" | "oversized" | "liquid";
  type_category_detail?: any;

  origin?: any;
  origin_port?: any;
  destination?: any;
  destination_port?: any;

  shipping_date: string; // ISO string
  weight: number;
  volume: number;
  total_charges: number;

  associated_services?: any;

  document_status: string;
  invoice_status: string;
  payable_status: string;

  received_by: string;
  note: string;

  created_at: string;
  created_by?: string;
  updated_at: string;
  updated_by?: string;

  delivered_at: string;
  by_units: boolean;

  freight_terms?: any;
  items?: any[];
  routes?: any[];
}
