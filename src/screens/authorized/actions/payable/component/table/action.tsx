import { MdMoreVert } from "react-icons/md";
import { Button, Dropdown, useEnigmaUI } from "@/components";
import type { PayableData } from "../type";

interface TableActionsProps {
  row: PayableData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();

  const handlePayment = () => {
    openModal({
      id: "payment-payable",
      content: (
        <span>Hallo</span>
        // <DeleteForm
        //   data={row}
        //   onClose={() => {
        //     closeModal();
        //     reload?.();
        //   }}
        // />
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
              onSelect={handlePayment}
            >
              Pay
            </Dropdown.Item>
          )}
        </div>
      </Dropdown>
    </div>
  );
};

export default TableActions;
