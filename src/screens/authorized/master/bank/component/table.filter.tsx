import { useEffect, useMemo, useState } from 'react';

import { Select } from '@/components';
import TableFilters from '@/components/ui/table/filter';

// TableFilter props: accept any filter shape
type CommonFilters = {
  payment_type?: string;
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

  const [payment_type, setPaymentType] = useState<string>('');

  useEffect(() => {
    setPaymentType(current.payment_type ?? '');
  }, [current.payment_type]);

  const handleClear = () => {
    setPaymentType('');
    table.filter({ payment_type: '' });
  };

  const handleFilter = () => {
    table.filter({ payment_type });
  };

  const isDirty = useMemo(() => {
    return (payment_type || '') !== (current.payment_type || '');
  }, [payment_type, current]);

  const anyActive = !!current.payment_type;

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <Select
          label="Payment Type"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'Manual Transfer', value: 'manual_transfer' },
            { label: 'Bank Transfer', value: 'bank_transfer' },
            { label: 'QRIS', value: 'qris' },
            { label: 'Gopay', value: 'gopay' },
            { label: 'shopeepay', value: 'shopeepay' },
            { label: 'Mandiri Va', value: 'echannel' },
          ]}
          value={payment_type}
          onChange={(e) => setPaymentType(e?.target?.value)}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
