export interface PaymentData {
  id: string | number;
  company_id?: string;
  bank_id?: string;
  ref_id: string;
  ref_code: string;
  ref_type: string;
  external_id: string;
  status: string;
  amount: number;

  paid_at: string;
  metadata?: any;
  expired_at: string;
  created_at: string;

  bank?: any;
}

export const statusOptions: { label: string; value: string }[] = [
  { label: 'Unpaid', value: 'unpaid' },
  { label: 'Active', value: 'active' },
  { label: 'Settlement', value: 'settlement' },
  { label: 'Expire', value: 'expire' },
];