import { useEffect, useMemo, useState } from 'react';

import SelectDropdown from '@/components/select-dropdown';
import TableFilters from '@/components/ui/table/filter';
import { statusOptions } from '../type';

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
        <SelectDropdown<{ label: string; value: string }>
          label="Status"
          placeholder="Filter Status"
          value={statusOptions.find((opt) => opt.value === status) ?? null}
          onChange={(opt) => setStatus(opt.value)}
          onClear={() => setStatus('')}
          getLabel={(opt) => opt.label}
          data={statusOptions}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
