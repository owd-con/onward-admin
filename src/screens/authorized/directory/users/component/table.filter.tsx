import { useEffect, useMemo, useState } from 'react';

import SelectDropdown from '@/components/select-dropdown';
import TableFilters from '@/components/ui/table/filter';

import { statusOptions } from './type';
import { useUsergroup } from '@/services/usergroup/hooks';

// TableFilter props: accept any filter shape
type CommonFilters = {
  usergroup_id?: string;
  status?: string;
  selectedUsergroup?: any | null;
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
  const { getUsergroup, getUsergroupResult } = useUsergroup();
  const current = table.State?.filter ?? {};

  const [status, setStatus] = useState<string>(current.status || '');
  const [selectedUsergroup, setSelecteddUsergroup] = useState<any | null>(current.selectedUsergroup ?? null);

  useEffect(() => {
    setStatus(current.status ?? '');
  }, [current.status]);

  const fetchData = (page: number, search?: string) => {
    getUsergroup({ page, search });
  };

  const handleClear = () => {
    setStatus('');
    setSelecteddUsergroup(null);
    table.filter({ status: '', usergroup_id: '', selectedUsergroup: null });
  };

  const handleFilter = () => {
    table.filter({ usergroup_id: selectedUsergroup?.id ?? '', status, selectedUsergroup });
  };

  const isDirty = useMemo(() => {
    return (status || '') !== (current.status || '') || (selectedUsergroup?.id || '') !== (current.usergroup_id || '');
  }, [status, selectedUsergroup, current]);

  const anyActive = !!(current.usergroup_id || current.status);

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <SelectDropdown<any>
          label="Usergroup"
          placeholder="Select Usergroup"
          value={selectedUsergroup}
          onChange={setSelecteddUsergroup}
          onClear={() => setSelecteddUsergroup(null)}
          getLabel={(item) => item.name ?? ''}
          fetchData={fetchData}
          hook={getUsergroupResult}
        />

        <SelectDropdown<{ label: string; value: string; type: string }>
          label="Status"
          placeholder="Select Status"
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
