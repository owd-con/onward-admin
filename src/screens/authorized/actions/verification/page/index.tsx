import { useMemo } from 'react';

import {PageHeader, PageBody} from "@/components/layout";
import useTable from '@/services/table/hooks';

import createTableConfig from '../component/table/config';
import { useDrawerDetail } from '@/screens/authorized/details';

const VerificationPage = () => {
  const { show } = useDrawerDetail();

  const tableConfig = useMemo(() => {
    return createTableConfig({
      onClick: (v) => {
        const value = v as { id: string | '' };
        show({ id: value?.id, type: 'company' });
      },
      onReload: () => {
        Table.boot();
      },
    });
  }, []);

  const Table = useTable('verifications', tableConfig);

  return (
    <div className="max-h-screen">
      <PageHeader title="Verifications">
        <Table.Tools downloadable />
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
export default VerificationPage;
