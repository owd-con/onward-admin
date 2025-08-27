import { useEffect, useMemo, useState } from 'react';

import { Select } from '@/components';
import TableFilters from '@/components/ui/table/filter';

import { defaultTypeOptions, SubtypeOptions } from './type';

// TableFilter props: accept any filter shape
type CommonFilters = {
  subtype?: string;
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
  const [type, setType] = useState<string>('');
  const [subtype, setSubtype] = useState<string>('');

  useEffect(() => {
    setType(current.type ?? '');
    setSubtype(current.subtype ?? '');
  }, [current.type, current.subtype]);

  const handleClear = () => {
    setType('');
    setSubtype('');
    table.filter({ type: '', subtype: '' });
  };

  const handleFilter = () => {
    table.filter({ type, subtype });
  };

  const isDirty = useMemo(() => {
    return (subtype || '') !== (current.subtype || '') || (type || '') !== (current.type || '');
  }, [subtype, type, current]);

  const anyActive = !!(current.subtype || current.type);

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <Select label="Type" className="capitalize" options={defaultTypeOptions.data} value={type} onChange={(e) => setType(e?.target?.value)} />

        <Select label="Subtype" className="capitalize" options={SubtypeOptions} value={subtype} onChange={(e) => setSubtype(e?.target?.value)} />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
