import { useMemo } from "react";
import { FiPlus } from "react-icons/fi";

import { Button, useEnigmaUI } from "../../../../components";
import createTableConfig from "../component/table.config";
import useTable from "../../../../services/table/hooks";
import FormSection from "../component/form";
import TableFilter from "../component/table.filter";

const UsersPage = () => {
  const { openModal, closeModal } = useEnigmaUI();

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

  const Table = useTable("users", tableConfig);

  const handleOpen = () => {
    openModal({
      id: "create-users",
      content: (
        <FormSection
          onClose={() => {
            closeModal();
            Table.boot();
          }}
        />
      ),
    });
  };

  return (
    <div className="p-6 space-y-4 max-h-screen">
      <div className="card bg-base-100 card-border border-base-300 w-full p-4 rounded-lg flex place-items-center place-content-between">
        {/* <div className="">User</div> */}
        <Table.Tools downloadable>
          <Button
            size="sm"
            variant="info"
            styleType="soft"
            className="hover:!text-white"
            onClick={handleOpen}
          >
            <FiPlus />
            Create
          </Button>

          <TableFilter table={Table} />
        </Table.Tools>
      </div>

      <div className="card bg-base-100 card-border border-base-300 w-full">
        <Table.Render />
        <Table.Pagination />
      </div>
    </div>
  );
};
export default UsersPage;
