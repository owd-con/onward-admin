export interface BankData {
  id: string;
  name?: string;
  payment_type?: string;
  account_number?: string;
  logo?: string;
}

export const paymentTypeOptions: { label: string; value: string }[] = [
  { label: 'Manual Transfer', value: 'manual_transfer' },
  { label: 'Bank Transfer', value: 'bank_transfer' },
  { label: 'QRIS', value: 'qris' },
  { label: 'Gopay', value: 'gopay' },
  { label: 'shopeepay', value: 'shopeepay' },
  { label: 'Mandiri Va', value: 'echannel' },
];
