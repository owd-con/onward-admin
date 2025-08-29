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

export const statusOptions: { label: string; value: string }[] = [
  { label: 'New', value: 'new' },
  { label: 'Publish', value: 'published' },
  { label: 'Prosess', value: 'process' },
  { label: 'Overdue', value: 'overdue' },
  { label: 'Completed', value: 'completed' },
];

export const paymentOptions: { label: string; value: string }[] = [
  { label: 'Unpaid', value: 'unpaid' },
  { label: 'Paid', value: 'paid' },
  { label: 'Partial Paid', value: 'partial_paid' },
];
