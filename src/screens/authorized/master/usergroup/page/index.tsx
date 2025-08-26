import { useMemo } from "react";
import { CirclePlus }  from "lucide-react";
import useTable from "@/services/table/hooks";
import { Button, useEnigmaUI } from "@/components";
import {PageHeader, PageBody} from "@/components/layout";

import createTableConfig from "../component/table/config";
import FormSection from "../component/form";

const UsergroupPage = () => {
  const { openModal, closeModal } = useEnigmaUI();

  const tableConfig = useMemo(() => {
    return createTableConfig({
      onReload: () => {
        Table.boot();
      },
    });
  }, []);

  const Table = useTable("usergroup", tableConfig);

  const handleOpen = () => {
    openModal({
      id: "create-usergroup",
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
      <PageHeader title="Usergroup">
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
export default UsergroupPage;
