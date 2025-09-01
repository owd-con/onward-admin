import { MdMoreVert } from "react-icons/md";
import { Button, Dropdown, useEnigmaUI } from "@/components";
import type { RefundData } from "../type";
import InputForm from "../form";
import PaidForm from "../form/paid";

interface TableActionsProps {
  row: RefundData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();

  const handleUpdate = () => {
    openModal({
      id: "edit-refund",
      content: (
        <InputForm
          data={row}
          onClose={() => {
            closeModal();
            reload?.();
          }}
        />
      ),
    });
  };

  const handlePaid = () => {
    openModal({
      id: "paid-refund",
      content: (
        <PaidForm
          data={row}
          onClose={() => {
            closeModal();
            reload?.();
          }}
        />
      ),
    });
  };

  if (row?.status === 'paid') return null;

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
          {row?.bank_name !== '' && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-success"
              onSelect={handlePaid}
            >
              Bayar
            </Dropdown.Item>
          )}

          <Dropdown.Item
              className="text-xs capitalize font-normal text-default"
              onSelect={handleUpdate}
            >
              Update
            </Dropdown.Item>
        </div>
      </Dropdown>
    </div>
  );
};

export default TableActions;
