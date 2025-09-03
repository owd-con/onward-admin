import { useEffect, useMemo } from 'react';

import { PageBody, PageHeader } from '@/components/layout';
import useTable from '@/services/table/hooks';

import createTableConfig from '../component/table/config';
import TableFilter from '../component/table/filter';
import { useSelector } from 'react-redux';
import type { RootState } from '@/services/store';

const InvoicePage = () => {
  const fallback = useSelector((state: RootState) => state.utils?.fallback);

  const tableConfig = useMemo(() => {
    return createTableConfig({    });
  }, []);

  useEffect(() => {
    if (fallback !== '') {
      Table.boot();
    }
  }, [fallback])

  const Table = useTable('invoices', tableConfig);

  return (
    <div className="max-h-screen">
      <PageHeader title="Invoices">
        <Table.Tools downloadable>
          <TableFilter table={Table} />
        </Table.Tools>
      </PageHeader>

      <PageBody>
        <div className="card bg-base-100 card-border border-base-300 w-full">
          <Table.Render />
          <Table.Pagination />
        </div>
      </PageBody>
    </div>
  );
};
export default InvoicePage;
