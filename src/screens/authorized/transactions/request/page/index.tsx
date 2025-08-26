import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import useTable from "@/services/table/hooks";
import {PageHeader, PageBody} from "@/components/layout";

import createTableConfig from "../component/table/config";
import TableFilter from "../component/table/filter";

const RequestPage = () => {
  const navigate = useNavigate();

  const tableConfig = useMemo(() => {
    return createTableConfig({
      onClick: (v) => {
        const value = v as { id: string | number };
        navigate(`/transactions/requests/${value?.id}`);
        console.log('------------')
      },
      onReload: () => {
        Table.boot();
      },
    });
  }, []);

  const Table = useTable("request", tableConfig);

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
export default RequestPage;
