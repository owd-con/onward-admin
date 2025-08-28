import { useEffect, useMemo, useState } from 'react';

import { Select } from '@/components';
import TableFilters from '@/components/ui/table/filter';

// TableFilter props: accept any filter shape
type CommonFilters = {
  pricing_schema?: string;
  unit?: string;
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

  const [pricing_schema, setPricingSchema] = useState<string>('');
  const [unit, setUnit] = useState<string>('');

  useEffect(() => {
    setPricingSchema(current.pricing_schema ?? '');
    setUnit(current.unit ?? '');
  }, [current.pricing_schema, current.unit]);

  const handleClear = () => {
    setPricingSchema('');
    setUnit('');
    table.filter({ unit: '', pricing_schema: '' });
  };

  const handleFilter = () => {
    table.filter({ pricing_schema, unit });
  };

  const isDirty = useMemo(() => {
    return (pricing_schema || '') !== (current.pricing_schema || '') || (unit || '') !== (current.unit || '');
  }, [pricing_schema, unit, current]);

  const anyActive = !!(current.pricing_schema || current.unit);

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <Select
          label="Pricing Schema"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'Trip Base', value: 'trip_base' },
            { label: 'Weight Base', value: 'weight_base' },
          ]}
          value={pricing_schema}
          onChange={(e) => setPricingSchema(e?.target?.value)}
        />
        <Select
          label="Unit"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'Per Trip', value: 'per_trip' },
            { label: 'Per Kg', value: 'per_kg' },
            { label: 'Per M3', value: 'per_m3' },
          ]}
          value={unit}
          onChange={(e) => setUnit(e?.target?.value)}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
