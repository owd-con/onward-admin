export interface ReceivableData {
  id: string;
  company_id: string;

  customer?: any;
  code: string;

  schedule_date: string;
  terms_of_payment: number;
  due_date: string;
  emails: string[];
  billing_address: string;

  subtotal_price: number;
  subtotal_discount: number;
  subtotal_nett: number;

  taxes: any[];
  ppn_value: number;
  pph_percentage: number;
  pph_value: number;

  discount_value: number;
  discount_percentage: number;

  total_charges: number;
  total_paid: number;

  document_status: string;
  payment_status: string;
  note: string;

  created_at: string;
  created_by?: string;
  updated_at: string;
  updated_by?: string;

  orders?: any[];
}