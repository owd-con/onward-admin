import { useEffect, useMemo, useState } from 'react';

import { Select } from '@/components';
import TableFilters from '@/components/ui/table/filter';

type CommonFilters = {
  status?: string;
  type?: string;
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

  const [status, setStatus] = useState<string>('');
  const [type, setType] = useState<string>('');

  useEffect(() => {
    setStatus(current.status ?? '');
    setType(current.type ?? '');
  }, [current.status, current.type]);

  const handleClear = () => {
    setStatus('');
    setType('');
    table.filter({ status: '', type: '' });
  };

  const handleFilter = () => {
    table.filter({ status, type });
  };

  const isDirty = useMemo(() => {
    return (status || '') !== (current.status || '') || (type || '') !== (current.type || '');
  }, [status, type, current]);

  const anyActive = !!(current.status || current.type);

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-2 lg:grid-cols-2 gap-3">
        <Select
          label="Status"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'Submitted', value: 'submitted' },
            { label: 'Offered', value: 'offered' },
            { label: 'Accepted', value: 'accepted' },
            { label: 'Closed', value: 'closed' },
          ]}
          value={status}
          onChange={(e) => setStatus(e?.target?.value)}
        />
        <Select
          label="Delivery Type"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'DOOR TO DOOR', value: 'DOOR TO DOOR' },
            { label: 'DOOR TO PORT', value: 'DOOR TO PORT' },
            { label: 'PORT TO PORT', value: 'PORT TO PORT' },
            { label: 'PORT TO DOOR', value: 'PORT TO DOOR' },
          ]}
          value={type}
          onChange={(e) => setType(e?.target?.value)}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
