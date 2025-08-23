import { useMemo } from "react";
import {
  useNavigate,
} from "react-router-dom";

import createTableConfig from "../component/table.config";
import useTable from "../../../../services/table/hooks";

const WaitingListPage = () => {

  const tableConfig = useMemo(() => {
    return createTableConfig({
      onClick: (v) => {
        console.log(v);
      },
      onReload: () => {
        Table.boot();
      },
    });
  }, []);

  const Table = useTable("waiting-list", tableConfig);

  return (
    <div className="p-6 space-y-4 max-h-screen">
      <div className="bg-white w-full p-4 rounded-lg flex place-items-center place-content-between">
        {/* <div className="">User</div> */}
        <Table.Tools downloadable />
      </div>

      <div className="h-full w-full overflow-auto bg-white p-4 rounded-lg">
        <Table.Render />
        <Table.Pagination />
      </div>
    </div>
  );
};
export default WaitingListPage;
