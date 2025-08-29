import React, { useMemo } from 'react';

import { PageBody, PageHeader } from '@/components/layout';
import useTable from '@/services/table/hooks';

import createTableConfig from '../component/table/config';
import TableFilter from '../component/table/filter';

const RequestPage = () => {
  // 🧠 Memoize `show` so that `tableConfig` doesn't change every render

  const tableConfig = useMemo(() => {
    return createTableConfig({
      onReload: () => Table.refetch(), // this will be fixed below
    });
  }, []);

  // ❌ This line is problematic: Table is used before declared
  //    and refetch() is being referenced inside `tableConfig` before Table exists

  const Table = useTable('request', tableConfig);

  console.log('this should not rerender if in the table config click detail ');

  return (
    <div className="max-h-screen">
      <PageHeader title="Requests">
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

export default React.memo(RequestPage);
