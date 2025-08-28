import { Select } from '@/components';
import { useEffect, useMemo, useState } from 'react';

import TableFilters from '@/components/ui/table/filter';

// TableFilter props: accept any filter shape
type CommonFilters = {
  status?: string;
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

  useEffect(() => {
    setStatus(current.status ?? '');
  }, [current.status]);

  const handleClear = () => {
    setStatus('');
    table.filter({ status: '' });
  };

  const handleFilter = () => {
    table.filter({ status });
  };

  const isDirty = useMemo(() => {
    return (status || '') !== (current.status || '');
  }, [status, current]);

  const anyActive = !!(current.status );

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Status"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'Unpaid', value: 'unpaid' },
            { label: 'Active', value: 'active' },
            { label: 'Settlement', value: 'settlement' },
            { label: 'Expire', value: 'expire' },
          ]}
          value={status}
          onChange={(e) => setStatus(e?.target?.value)}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
