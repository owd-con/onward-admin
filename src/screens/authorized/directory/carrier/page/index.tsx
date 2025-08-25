import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import { CirclePlus }  from "lucide-react";
import { Button, useEnigmaUI } from "@/components";
import {PageHeader, PageBody} from "@/components/layout";

import createTableConfig from "../component/table/config";
import FormSection from "../component/form";
import useTable from "@/services/table/hooks";

const CarrierPage = () => {
  const navigate = useNavigate();

  const { openModal, closeModal } = useEnigmaUI();

  const tableConfig = useMemo(() => {
    return createTableConfig({
      onClick: (v) => {
        const value = v as { id: string | number };
        navigate(`/directory/carrier/${value?.id}`);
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
    <div className="max-h-screen">
      <PageHeader title="Carrier">
        <Table.Tools downloadable>
          <Button
            size="sm"
            variant="info"
            styleType="soft"
            className="hover:!text-white"
            onClick={handleOpen}
          >
            <CirclePlus size={18} />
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
export default CarrierPage;
