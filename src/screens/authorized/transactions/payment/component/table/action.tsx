import { Button,  useEnigmaUI } from "@/components";
import type { PaymentData } from "../type";
import PayForm from "../form/index";
import { FaCreditCard } from "react-icons/fa";

interface TableActionsProps {
  row: PaymentData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();

  const handlePay = () => {
    openModal({
      id: "pay-payment",
      content: (
        <PayForm
          data={row}
          onClose={() => {
            closeModal();
            reload?.();
          }}
        />
      ),
    });
  };

  console.log(row?.bank)

  if (row?.bank !== undefined) return;

  return (
    <div>
      <Button onClick={() => handlePay()} size="xs" shape="circle" variant="success">
        <FaCreditCard className="w-4 h-4"/>
      </Button>
    </div>
  );
};

export default TableActions;
