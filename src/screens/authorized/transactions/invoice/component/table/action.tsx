import { MdMoreVert } from "react-icons/md";
import { Button, Dropdown, useEnigmaUI } from "@/components";
import type { ReceivableData } from "../type";
import DeleteForm from "../publish";

interface TableActionsProps {
  row: ReceivableData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();

  const handlePublish = () => {
    openModal({
      id: "publish-order",
      content: (
        <DeleteForm
          data={row}
          onClose={() => {
            closeModal();
            reload?.();
          }}
        />
      ),
    });
  };

  if (!(row?.document_status === 'new' || row?.document_status === 'overdue')) return null;

  return (
    <div>
      <Dropdown
        position="end"
        trigger={
          <Button size="sm" shape="circle" styleType="ghost">
            <MdMoreVert />
          </Button>
        }
      >
        <div className="w-40 !text-xs">
          {(row?.document_status === 'new' || row?.document_status === 'overdue') && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-default"
              onSelect={handlePublish}
            >
              Publish
            </Dropdown.Item>
          )}
        </div>
      </Dropdown>
    </div>
  );
};

export default TableActions;
