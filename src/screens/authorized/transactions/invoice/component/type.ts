export interface ReceivableData {
  id: string;
  company?: any;

  orders?: any;
  code: string;

  schedule_date: string;
  terms_of_payment: number;
  due_date: string;
  emails: string[];
  billing_address: string;

  total_charges: number;
  total_paid: number;

  document_status: string;
  payment_status: string;
  note: string;

  created_at: string;
  created_by?: string;
  updated_at: string;
  updated_by?: string;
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

export const paymentMethodOptions: { label: string; value: string }[] = [
  { label: "Kas Tunai", value: "Kas Tunai" },
  { label: "Transfer Bank", value: "Transfer Bank" },
  { label: "Cek&Giro", value: "Cek&Giro" },
  { label: "Kartu Kredit", value: "Kartu Kredit" },
];