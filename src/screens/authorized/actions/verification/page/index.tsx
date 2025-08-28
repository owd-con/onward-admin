import { useMemo } from 'react';
import { useNavigate } from "react-router-dom";

import {PageHeader, PageBody} from "@/components/layout";
import useTable from '@/services/table/hooks';

import createTableConfig from '../component/table/config';

const VerificationPage = () => {
  const navigate = useNavigate();

  const tableConfig = useMemo(() => {
    return createTableConfig({
      onClick: (v) => {
        const value = v as { id: string | number };
        navigate(`/actions/verification/${value?.id}`);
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
