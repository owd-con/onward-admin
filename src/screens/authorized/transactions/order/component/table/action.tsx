import { MdMoreVert } from "react-icons/md";
import { Button, Dropdown, useEnigmaUI } from "@/components";
import type { OrderData } from "../type";
import RefundForn from "../form/refund";
import InvoiceForm from "../form/invoice";
import PayableForm from "../form/payable";
import { FaInfoCircle } from "react-icons/fa";
import { useDrawerDetail } from "@/screens/authorized/details";

interface TableActionsProps {
  row: OrderData; // Replace 'any' with a more specific type if available
}

const TableActions = ({ row }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();

  const { show } = useDrawerDetail();


  const handleRefund = () => {
    openModal({
      id: "refund-order",
      content: (
        <RefundForn
          data={row}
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
          onClose={() => {
            closeModal();
          }}
        />
      ),
    });
  };

  const isRefund = row?.invoice_status === 'paid';

  const makePayment = row?.invoice_status === 'pending';

  const payVendor = row?.payable_status === 'pending' && row?.document_status === 'delivered'

  if ((row?.document_status === 'cancelled' || row?.document_status === 'disputed') && (!isRefund || !makePayment || !payVendor)) {
    return (
       <div>
        <Button onClick={() => show({ id: row.id, type: 'order' })} size="xs" shape="circle" styleType="ghost">
          <FaInfoCircle className="w-4 h-4"/>
        </Button>
      </div>
    )
  }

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
          {isRefund && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-default"
              onSelect={handleRefund}
            >
              Refund
            </Dropdown.Item>
          )}

          {makePayment && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-info"
              onSelect={handleInvoice}
            >
              Make Invoice
            </Dropdown.Item>
          )}

          {payVendor && (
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
