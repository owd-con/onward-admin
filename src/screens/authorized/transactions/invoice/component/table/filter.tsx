import { useEffect, useMemo, useState } from 'react';

import TableFilters from '@/components/ui/table/filter';
import SelectDropdown from '@/components/select-dropdown';
import { paymentOptions, statusOptions } from '../type';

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
        <SelectDropdown<{ label: string; value: string }>
          label="Status"
          placeholder="Filter Status"
          value={statusOptions.find((opt) => opt.value === status) ?? null}
          onChange={(opt) => setStatus(opt.value)}
          onClear={() => setStatus('')}
          getLabel={(opt) => opt.label}
          data={statusOptions}
        />
        <SelectDropdown<{ label: string; value: string }>
          label="Payment"
          placeholder="Filter Payment"
          value={paymentOptions.find((opt) => opt.value === payment_status) ?? null}
          onChange={(opt) => setPaymentStatus(opt.value)}
          onClear={() => setPaymentStatus('')}
          getLabel={(opt) => opt.label}
          data={paymentOptions}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
