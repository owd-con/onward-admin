import { Select } from '@/components';
import { useEffect, useMemo, useState } from 'react';

import TableFilters from '@/components/ui/table/filter';

// TableFilter props: accept any filter shape
type CommonFilters = {
  document_status?: string;
  payment_status?: string;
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

  const [document_status, setDocumentStatus] = useState(current.document_status ?? '');
  const [payment_status, setPaymentStatus] = useState(current.payment_status ?? '');
  const [type, setType] = useState(current.type ?? '');

  useEffect(() => {
    setDocumentStatus(current.document_status ?? '');
    setPaymentStatus(current.payment_status ?? '');
    setType(current.type ?? '');
  }, [current.document_status, current.payment_status, current.type]);

  const handleClear = () => {
    setDocumentStatus('');
    setPaymentStatus('');
    setType('');
    table.filter({ document_status: '', payment_status: '', type: '' });
  };

  const handleFilter = () => {
    table.filter({ document_status, payment_status, type });
  };

  const isDirty = useMemo(() => {
    return (document_status || '') !== (current.document_status || '') || (payment_status || '') !== (current.payment_status || '') || (type || '') !== (current.type || '');
  }, [document_status, payment_status, type, current]);

  const anyActive = !!(current.document_status || current.payment_status || current.type);

  return (
    <TableFilters isActive={anyActive} isDirty={isDirty} handleClear={handleClear} handleFilter={handleFilter}>
      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Status"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'New', value: 'new' },
            { label: 'On Pickup', value: 'on_pickup' },
            { label: 'On Delivery', value: 'on_delivery' },
            { label: 'Delivered', value: 'delivered' },
            { label: 'Disputed', value: 'disputed' },
            { label: 'Cancelled', value: 'cancelled' },
          ]}
          value={document_status}
          onChange={(e) => setDocumentStatus(e?.target?.value)}
        />
        <Select
          label="Payment"
          className="capitalize"
          options={[
            { label: 'Choose One', value: '', disabled: true },
            { label: 'Pending', value: 'pending' },
            { label: 'Unpaid', value: 'unpaid' },
            { label: 'Paid', value: 'paid' },
            { label: 'Partial Paid', value: 'partial_paid' },
          ]}
          value={payment_status}
          onChange={(e) => setPaymentStatus(e?.target?.value)}
        />
        <Select
          label="Delivery Type"
          className="capitalize col-span-2"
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
