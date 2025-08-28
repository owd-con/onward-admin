import { useEffect, useMemo, useState } from 'react';

import SelectDropdown from '@/components/select-dropdown';
import TableFilters from '@/components/ui/table/filter';
import clsx from 'clsx';

import { useCategories } from '@/services/categories/hooks';

import { type CategoryData, hsLevelOptions } from './type';

// TableFilter props: accept any filter shape
type CommonFilters = {
  parent_id?: string;
  level?: string;
  selectedCategory?: CategoryData | null;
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
  const { getCategories, getCategoriesResult } = useCategories();
  const current = table.State?.filter ?? {};

  const [level, setLevel] = useState<string>(current.level ?? '');
  const [selectedCategory, setSelectedCategory] = useState<CategoryData | null>(current.selectedCategory ?? null);

  useEffect(() => {
    // setSelectedParent(current.parent_id ?? '');
    setLevel(current.level ?? '');
  }, [current.parent_id, current.level]);

  const fetchData = (page: number, search?: string) => {
    getCategories({ page, search });
  };

  const handleClear = () => {
    setLevel('');
    setSelectedCategory(null);
    table.filter({ parent_id: '', level: '', selectedCategory: null });
  };

  const handleFilter = () => {
    table.filter({ parent_id: selectedCategory?.id ?? '', level: level, selectedCategory });
  };

  const isDirty = useMemo(() => {
    return (level || '') !== (current.level || '') || (selectedCategory?.id || '') !== (current.parent_id || '');
  }, [level, selectedCategory, current]);

  const anyActive = !!(current.parent_id || current.level);

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <SelectDropdown<CategoryData>
          label="category"
          placeholder="Select Parent"
          value={selectedCategory}
          onChange={setSelectedCategory}
          onClear={() => setSelectedCategory(null)}
          getLabel={(item) => item.name_id ?? ''}
          renderItem={(item) => (
            <div className={clsx('flex place-items-center place-content-between')}>
              {item.name_id}
              <span className="text-base-content/50">{item?.hs_code}</span>
            </div>
          )}
          fetchData={fetchData}
          hook={getCategoriesResult}
        />

        <SelectDropdown<{ label: string; value: string }>
          label="HS Level"
          placeholder="Select HS Level"
          value={hsLevelOptions.find((opt) => opt.value === level) ?? null}
          onChange={(opt) => setLevel(opt.value)}
          onClear={() => setLevel('')}
          getLabel={(opt) => opt.label}
          data={hsLevelOptions}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
