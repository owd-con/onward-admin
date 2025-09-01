import { MdMoreVert } from "react-icons/md";
import { Button, Dropdown, useEnigmaUI } from "@/components";
import type { PayableData } from "../type";
import PaymentForm from "../form/payment";
import { FaMoneyCheckAlt } from "react-icons/fa";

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
        <PaymentForm
          payable={row}
          onSuccess={() => {
            closeModal();
            reload?.();
          }}
          onClose={() => {
            closeModal();
          }}
        />
      ),
    });
  };

  if (row?.payment_status === 'paid') return

  return (
    <div>
      <Button onClick={handlePayment} size="xs" shape="circle" variant="info">
        <FaMoneyCheckAlt className="w-4 h-4"/>
      </Button>
    </div>
  );
};

export default TableActions;
