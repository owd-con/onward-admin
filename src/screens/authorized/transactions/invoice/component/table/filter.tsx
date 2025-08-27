import { Select } from '@/components';
import { useEffect, useMemo, useState } from 'react';

import TableFilters from '@/components/ui/table/filter';

// TableFilter props: accept any filter shape
type CommonFilters = {
  status?: string;
  payment_status?: string;
};

interface TableFilterProps {
  table: {
    filter: (params: Partial<CommonFilters>) => void;
    State: {
      loading: boolean;
      filter: Partial<CommonFilters>;
    };
  };
}

const TableFilter: React.FC<TableFilterProps> = ({ table }) => {
  const current = table.State?.filter ?? {};

  const [status, setStatus] = useState(current.status ?? '');
  const [payment_status, setPaymentStatus] = useState(current.payment_status ?? '');

  useEffect(() => {
    setStatus(current.status ?? '');
    setPaymentStatus(current.payment_status ?? '');
  }, [current.status, current.payment_status]);

  const handleClear = () => {
    setStatus('');
    setPaymentStatus('');
    table.filter({ status: '', payment_status: '' });
  };

  const handleFilter = () => {
    table.filter({ status, payment_status });
  };

  const isDirty = useMemo(() => {
    return (status || '') !== (current.status || '') || (payment_status || '') !== (current.payment_status || '');
  }, [status, payment_status, current]);

  const anyActive = !!(current.status || current.payment_status);

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Status"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'New', value: 'new' },
            { label: 'Publish', value: 'published' },
            { label: 'Prosess', value: 'process' },
            { label: 'Overdue', value: 'overdue' },
            { label: 'Completed', value: 'completed' },
          ]}
          value={status}
          onChange={(e) => setStatus(e?.target?.value)}
        />
        <Select
          label="Payment"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'Unpaid', value: 'unpaid' },
            { label: 'Paid', value: 'paid' },
            { label: 'Partial Paid', value: 'partial_paid' },
          ]}
          value={payment_status}
          onChange={(e) => setPaymentStatus(e?.target?.value)}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
