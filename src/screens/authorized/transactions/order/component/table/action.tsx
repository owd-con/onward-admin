import { useNavigate } from "react-router-dom";

import { MdMoreVert } from "react-icons/md";
import { Button, Dropdown, useEnigmaUI } from "@/components";
import type { OrderData } from "../type";
import DeleteForm from "../delete";

interface TableActionsProps {
  row: OrderData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();

  const handleRefund = () => {
    openModal({
      id: "refund-order",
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
          {row?.payment_status === 'closed' && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-default"
              onSelect={handleRefund}
            >
              Refund
            </Dropdown.Item>
          )}
        </div>
      </Dropdown>
    </div>
  );
};

export default TableActions;
