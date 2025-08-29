import { useEffect, useMemo, useState } from 'react';

import SelectDropdown from '@/components/select-dropdown';
import TableFilters from '@/components/ui/table/filter';
import { pricingSchemaOptions, unitOptions } from '../type';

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
        <SelectDropdown<{ label: string; value: string }>
          label="Pricing Schema"
          placeholder="Filter Pricing Schema"
          value={pricingSchemaOptions.find((opt) => opt.value === pricing_schema) ?? null}
          onChange={(opt) => setPricingSchema(opt.value)}
          onClear={() => setPricingSchema('')}
          getLabel={(opt) => opt.label}
          data={pricingSchemaOptions}
        />

        <SelectDropdown<{ label: string; value: string }>
          label="Unit"
          placeholder="Filter Unit"
          value={unitOptions.find((opt) => opt.value === unit) ?? null}
          onChange={(opt) => setUnit(opt.value)}
          onClear={() => setUnit('')}
          getLabel={(opt) => opt.label}
          data={unitOptions}
        />
      </div>
    </TableFilters>
  );
};

export default TableFilter;
