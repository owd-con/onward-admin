import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useRefund } from "@/services/refund/hooks";
import type { PayableData } from "../type";

interface PaidFormProps {
  data?: PayableData;
  onClose: () => void;
}

const PaidForm: React.FC<PaidFormProps> = ({ data, onClose }) => {
  const { paidRefund, paidRefundResult } = useRefund();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    paidRefund({ id: data.id ?? '', payload });
  };

  useEffect(() => {
    if (paidRefundResult?.isSuccess) {
      onClose();
    }
  }, [paidRefundResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-success before:absolute before:-bottom-2">
          Paid Refund
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body>Are you sure ?</Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="success"
          shape="wide"
          onClick={onSubmit}
          isLoading={paidRefundResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={paidRefundResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default PaidForm;
