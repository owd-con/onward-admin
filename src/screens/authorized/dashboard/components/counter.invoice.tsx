import { useDashboard } from '@/services/dashboard/hooks';
import { useEffect } from 'react';
import StatCard from './stat.card';

function inMillion(value: number) {
  return `IDR ${(value / 1000000).toFixed(2)}`;
}

const CounterInvoice = ({ omset }: { omset: number }) => {
  const { getInvoice, getInvoiceResult } = useDashboard();

  useEffect(() => {
    getInvoice({});
  }, []);

  const result = getInvoiceResult?.data?.data;

  return (
    <div className="grid grid-cols-2 gap-4">
      <StatCard title="Omset" values={inMillion(omset)} desc="in millions" />
      <StatCard title="Receivable" values={inMillion(result?.receivable)} desc="in millions" />
      <StatCard title="Payable" values={inMillion(result?.payable)} desc="in millions" />
      <StatCard title="Overdue" values={inMillion(result?.overdue_receivable)} desc="in millions" />
    </div>
  );
};

export default CounterInvoice;
