import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { usePayment } from "@/services/payment/hooks";
import type { PaymentData } from "../type";

interface PaidFormProps {
  data?: PaymentData;
  onClose: () => void;
}

const PaidForm: React.FC<PaidFormProps> = ({ data, onClose }) => {
  const { paidPayment, paidPaymentResult } = usePayment();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    paidPayment({ id: data.id, payload });
  };

  useEffect(() => {
    if (paidPaymentResult?.isSuccess) {
      onClose();
    }
  }, [paidPaymentResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Paid Invoice
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body>Are you sure ?</Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="warning"
          shape="wide"
          onClick={onSubmit}
          isLoading={paidPaymentResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={paidPaymentResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default PaidForm;
