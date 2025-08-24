import { useMemo } from "react";
import { FiPlus } from "react-icons/fi";

import useTable from "@/services/table/hooks";
import {PageHeader, PageBody} from "@/components/layout";
import { Button, useEnigmaUI } from "@/components";

import createTableConfig from "../component/table.config";
import FormSection from "../component/form";

const ShipperPage = () => {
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

  const Table = useTable("shipper", tableConfig);

  const handleOpen = () => {
    openModal({
      id: "create-shipper",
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
    <div className="max-h-screen">
      <PageHeader title="Companies">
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
export default ShipperPage;
