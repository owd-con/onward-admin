import { MdMoreVert } from "react-icons/md";
import { Button, Dropdown, useEnigmaUI } from "@/components";
import type { OrderData } from "../type";
import RefundForn from "../form/refund";
import InvoiceForm from "../form/invoice";
import PayableForm from "../form/payable";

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
        <RefundForn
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

  const handleInvoice = () => {
    openModal({
      id: "invoice-order",
      content: (
        <InvoiceForm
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

  const handlePayable = () => {
    openModal({
      id: "payable-order",
      content: (
        <PayableForm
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

  if (!(row.invoice_status === 'paid' || (row?.invoice_status === 'pending' && row?.document_status === 'delivered') || (row?.payable_status === 'pending' && row?.document_status === 'delivered'))) return null;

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
          {row?.invoice_status === 'paid' && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-default"
              onSelect={handleRefund}
            >
              Refund
            </Dropdown.Item>
          )}

          {row?.invoice_status === 'pending' && row?.document_status === 'delivered' && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-info"
              onSelect={handleInvoice}
            >
              Make Invoice
            </Dropdown.Item>
          )}

          {row?.payable_status === 'pending' && row?.document_status === 'delivered' && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-warning"
              onSelect={handlePayable}
            >
              Pay Vendor
            </Dropdown.Item>
          )}
        </div>
      </Dropdown>
    </div>
  );
};

export default TableActions;
