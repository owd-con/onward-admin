import { useMemo } from "react";
import { FiPlus } from "react-icons/fi";

import { Button, useEnigmaUI } from "../../../../components";
import createTableConfig from "../component/table.config";
import FormSection from "../component/form";
import useTable from "../../../../services/table/hooks";

const CarrierPage = () => {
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

  const Table = useTable("carrier", tableConfig);

  const handleOpen = () => {
    openModal({
      id: "create-carrier",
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
      <div className="bg-white w-full p-4 rounded-lg flex place-items-center place-content-between">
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
        </Table.Tools>
      </div>

      <div className="h-full w-full overflow-auto bg-white p-4 rounded-lg">
        <Table.Render />
        <Table.Pagination />
      </div>
    </div>
  );
};
export default CarrierPage;
