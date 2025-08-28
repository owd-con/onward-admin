import { useEffect, useMemo, useState } from 'react';

import SelectDropdown from '@/components/select-dropdown';
import TableFilters from '@/components/ui/table/filter';

import { placeSubtypeOptions, placeTypeOptions } from './type';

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

  const [type, setType] = useState<string>(current.type || '');
  const [subtype, setSubtype] = useState<string>(current.subtype || '');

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

  const filteredSubtypes = useMemo(() => (type ? placeSubtypeOptions.filter((o) => o.type === type) : []), [type]);

  // keep `subtype` valid when `type` changes
  useEffect(() => {
    if (!type) {
      return;
    }

    const stillValid = placeSubtypeOptions.some((o) => o.value === subtype && o.type === type);
    if (!stillValid) setSubtype('');
  }, [type, subtype]);

  const isDirty = useMemo(() => {
    return (subtype || '') !== (current.subtype || '') || (type || '') !== (current.type || '');
  }, [subtype, type, current]);

  const anyActive = !!(current.subtype || current.type);

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <SelectDropdown<{ label: string; value: string }>
          label="Data Type"
          placeholder="Filter by type"
          value={placeTypeOptions.find((opt) => opt.value === type) ?? null}
          onChange={(opt) => setType(opt.value)}
          onClear={() => setType('')}
          getLabel={(opt) => opt.label}
          data={placeTypeOptions}
        />

        <SelectDropdown<{ label: string; value: string; type: string }>
          key={type || 'all'}
          label="Data Type"
          placeholder="Filter by type"
          value={placeSubtypeOptions.find((opt) => opt.value === subtype) ?? null}
          onChange={(opt) => setSubtype(opt.value)}
          onClear={() => setSubtype('')}
          getLabel={(opt) => opt.label}
          data={filteredSubtypes}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
