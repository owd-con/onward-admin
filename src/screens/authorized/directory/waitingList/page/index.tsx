import { useMemo } from "react";

import {PageHeader, PageBody} from "@/components/layout";

import createTableConfig from "../component/table.config";
import useTable from "@/services/table/hooks";

const WaitingListPage = () => {

  const tableConfig = useMemo(() => {
    return createTableConfig({
      onReload: () => {
        Table.boot();
      },
    });
  }, []);

  const Table = useTable("subscribe", tableConfig);

  return (
    <div className="max-h-screen">
      <PageHeader title="Waiting List">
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
export default WaitingListPage;
