export interface PayableData {
  id: string;
  company_id: string;

  vendor?: any;
  code: string;
  reff_code: string;

  schedule_date: string;
  terms_of_payment: number;
  due_date: string;

  subtotal_nett: number;
  discount_value: number;
  discount_percentage: number;

  ppn_value: number;
  ppn_percentage: number;
  pph_value: number;
  pph_percentage: number;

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

export const paymentMethodOptions: { label: string; value: string }[] = [
  { label: "Kas Tunai", value: "Kas Tunai" },
  { label: "Transfer Bank", value: "Transfer Bank" },
  { label: "Cek&Giro", value: "Cek&Giro" },
  { label: "Kartu Kredit", value: "Kartu Kredit" },
];