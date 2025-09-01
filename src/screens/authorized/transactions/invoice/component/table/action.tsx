import { Button, Dropdown, useEnigmaUI } from "@/components";
import type { ReceivableData } from "../type";
import PaymentForm from "../form/payment";
import BankForm from "../form/bank";
import { MdMoreVert } from "react-icons/md";

interface TableActionsProps {
  row: ReceivableData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();

  const handleGateway = () => {
    openModal({
      id: "gateway-invoice",
      content: (
        <BankForm
          data={row}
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

  const handlePayment = () => {
    openModal({
      id: "payment-invoice",
      content: (
        <PaymentForm
          receivable={row}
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
      <Dropdown
        position="end"
        trigger={
          <Button size="sm" shape="circle" styleType="ghost">
            <MdMoreVert />
          </Button>
        }
      >
        <div className="w-40 !text-xs">
          {row?.payment_status === 'unpaid' && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-success"
              onSelect={handleGateway}
            >
              Payment Gateway
            </Dropdown.Item>
          )}
          {row?.payment_status !== 'paid' && (row?.document_status != 'completed') && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-info"
              onSelect={handlePayment}
            >
              Receive Payment
            </Dropdown.Item>
          )}
        </div>
      </Dropdown>
    </div>
  );


};

export default TableActions;
