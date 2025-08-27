import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import { PageBody, PageHeader } from '@/components/layout';
import useTable from '@/services/table/hooks';

import createTableConfig from '../component/table/config';
import TableFilter from '../component/table/filter';

const InvoicePage = () => {
  const navigate = useNavigate();

  const tableConfig = useMemo(() => {
    return createTableConfig({
      onClick: (v) => {
        const value = v as { id: string | number };
        navigate(`/transactions/invoices/${value?.id}`);
      },
      onReload: () => {
        Table.boot();
      },
    });
  }, []);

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
