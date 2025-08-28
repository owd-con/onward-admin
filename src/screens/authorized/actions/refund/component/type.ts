export interface RefundData {
  id: string;
  code: string;
  orders: any;

  amount: number;
  account_number: string;
  account_name: string;
  bank_name: string;

  status: string;

  created_at: string;
  paid_at: string;
  paid_by?: string;

}