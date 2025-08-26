import { useNavigate } from "react-router-dom";

import { MdMoreVert } from "react-icons/md";
import { Button, Dropdown, useEnigmaUI } from "@/components";
import type { RequestData } from "../type";
import DeleteForm from "../delete";

interface TableActionsProps {
  row: RequestData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const navigate = useNavigate();
  const { openModal, closeModal } = useEnigmaUI();

  const handleReopen = () => {
    openModal({
      id: "reopen-request",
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

  const handleClose = () => {
    openModal({
      id: "close-request",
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

  if (row?.status === 'accepted') return null;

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
          {row?.status === 'closed' && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-error"
              onSelect={handleReopen}
            >
              Reopen
            </Dropdown.Item>
          )}

          {row?.status !== 'closed' && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-error"
              onSelect={handleClose}
            >
              Close
            </Dropdown.Item>
          )}
        </div>
      </Dropdown>
    </div>
  );
};

export default TableActions;
