import { useEffect, useMemo, useState } from 'react';

import { Select } from '@/components';
import CategorySelect from '@/components/select-remote/category';
import TableFilters from '@/components/ui/table/filter';

// TableFilter props: accept any filter shape
type CommonFilters = {
  parent_id?: string;
  level?: string;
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

  useEffect(() => {
    // setSelectedParent(current.parent_id ?? '');
    setLevel(current.level ?? '');
  }, [current.parent_id, current.level]);

  const handleClear = () => {
    setSelectedParent(null);
    setLevel('');
    table.filter({ parent_id: '', level: '' });
  };

  const handleFilter = () => {
    table.filter({ parent_id: selectedParent?.value?.id ? String(selectedParent?.value?.id) : '', level: level });
  };

  const isDirty = useMemo(() => {
    return (level || '') !== (current.level || '') || selectedParent?.value?.id !== current.parent_id;
  }, [level, current]);

  const anyActive = !!(current.parent_id || current.level);

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <CategorySelect label="Parent" initValue={selectedParent} placeholder="search name" value={selectedParent} onChange={(v) => setSelectedParent(v)} />

        <Select
          label="Level"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'Chapter', value: 'chapter' },
            { label: 'Hading', value: 'heading' },
            { label: 'Subheading', value: 'subheading' },
            { label: 'Item', value: 'item' },
          ]}
          value={level}
          onChange={(e) => setLevel(e?.target?.value)}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
