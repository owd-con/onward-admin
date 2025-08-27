import { useEffect, useMemo, useState } from 'react';

import { Select } from '@/components';
import ServiceSelect from '@/components/select-remote/service';
import TableFilters from '@/components/ui/table/filter';

type CommonFilters = {
  parent_id?: string;
  level?: string;
  mode?: string;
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

  type ParentValue = { id: string | number; [key: string]: any };

  const [selectedParent, setSelectedParent] = useState<{ label: string; value: ParentValue } | null>(null);
  const [level, setLevel] = useState<string>('');
  const [mode, setMode] = useState<string>('');

  useEffect(() => {
    setLevel(current.level ?? '');
    setMode(current.mode ?? '');
  }, [current.level, current.mode]);

  const handleClear = () => {
    setSelectedParent(null);
    setLevel('');
    setMode('');
    table.filter({ parent_id: '', level: '', mode: '' });
  };

  const handleFilter = () => {
    table.filter({ parent_id: selectedParent?.value?.id ? String(selectedParent?.value?.id) : '', level: level, mode: mode });
  };

  const isDirty = useMemo(() => {
    return (level || '') !== (current.level || '') || (mode || '') !== (current.mode || '');
  }, [level, mode, current]);

  const anyActive = !!(current.level || current.mode || current.parent_id);

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <ServiceSelect label="Parent" initValue={selectedParent} placeholder="search name" value={selectedParent} onChange={(v) => setSelectedParent(v)} />

        <Select
          label="Level"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'Service', value: 'service' },
            { label: 'Type', value: 'type' },
            { label: 'Variant', value: 'veriant' },
          ]}
          value={level}
          onChange={(e) => setLevel(e?.target?.value)}
        />

        <Select
          label="Mode"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'Air', value: 'AIR' },
            { label: 'Sea', value: 'SEA' },
            { label: 'Road', value: 'ROAD' },
          ]}
          value={mode}
          onChange={(e) => setMode(e?.target?.value)}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
