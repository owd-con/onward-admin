import { useEffect, useMemo, useState } from 'react';

import SelectDropdown from '@/components/select-dropdown';
import TableFilters from '@/components/ui/table/filter';
import { useService } from '@/services/service/hooks';
import { type ServiceData, levelOptions, modaOptions } from './type';

type CommonFilters = {
  parent_id?: string;
  level?: string;
  mode?: string;
  selectedParent?: ServiceData | null;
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
  const { getService, getServiceResult } = useService();

  const current = table.State?.filter ?? {};

  const [selectedParent, setSelectedParent] = useState<ServiceData | null>(current.selectedParent ?? null);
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
    table.filter({ parent_id: '', level: '', mode: '', selectedParent: null });
  };

  const handleFilter = () => {
    table.filter({ parent_id: selectedParent?.id ?? '', level: level, mode: mode, selectedParent: selectedParent });
  };

  const isDirty = useMemo(() => {
    return (level || '') !== (current.level || '') || (mode || '') !== (current.mode || '') || (selectedParent?.id || '') !== (current.parent_id || '');
  }, [level, mode, selectedParent, current]);

  const anyActive = !!(current.level || current.mode || current.parent_id);

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <SelectDropdown<ServiceData>
          label="Service Parent"
          placeholder="Select Parent"
          value={selectedParent}
          onChange={setSelectedParent}
          onClear={() => setSelectedParent(null)}
          getLabel={(item) => item.name ?? ''}
          fetchData={(page: number, search?: string) => getService({ page, search })}
          hook={getServiceResult}
        />

        <SelectDropdown<{ label: string; value: string }>
          label="Level"
          placeholder="Filter by level"
          value={levelOptions.find((opt) => opt.value === level) ?? null}
          onChange={(opt) => setLevel(opt.value)}
          onClear={() => setLevel('')}
          getLabel={(opt) => opt.label}
          data={levelOptions}
        />

        <SelectDropdown<{ label: string; value: string }>
          label="Moda"
          placeholder="Filter by moda"
          value={modaOptions.find((opt) => opt.value === mode) ?? null}
          onChange={(opt) => setMode(opt.value)}
          onClear={() => setMode('')}
          getLabel={(opt) => opt.label}
          data={modaOptions}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
