import { Button,  useEnigmaUI } from "@/components";
import type { PaymentData } from "../type";
import PayForm from "../form/index";
import { FaCheckCircle, FaCreditCard } from "react-icons/fa";
import PaidForm from "../form/paid";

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

  const handlePaid = () => {
    openModal({
      id: "paid-payment",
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


  return (
    <div>
      {row?.bank === undefined && (
        <Button onClick={() => handlePay()} size="xs" shape="circle" variant="success" title="Select Bank">
          <FaCreditCard className="w-4 h-4"/>
        </Button>
      )}

      {(row?.status === 'active' && row?.bank?.payment_type === 'manual_transfer') && (
        <Button onClick={() => handlePaid()} size="xs" shape="circle" variant="success" title="Already Paid">
          <FaCheckCircle className="w-4 h-4"/>
        </Button>
      )}
    </div>
  );
};

export default TableActions;
