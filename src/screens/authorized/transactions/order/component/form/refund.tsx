import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useOrders } from "@/services/orders/hooks";
import type { OrderData } from "../type";

interface RefundFormProps {
  data?: OrderData;
  onSuccess: () => void;
  onClose: () => void;
}

const RefundForm: React.FC<RefundFormProps> = ({ data, onClose, onSuccess }) => {
  const { refundOrders, refundOrdersResult } = useOrders();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    refundOrders({ id: data.id, payload });
  };

  useEffect(() => {
    if (refundOrdersResult?.isSuccess) {
      onSuccess();
    }
  }, [refundOrdersResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Refund Order
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body>Are you sure ?</Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="error"
          shape="wide"
          onClick={onSubmit}
          isLoading={refundOrdersResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={refundOrdersResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default RefundForm;
