import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useInvoicePayment } from "@/services/invoice_payment/hooks";
import { setFallback } from "@/services/utils/slice";
import { useDispatch } from "react-redux";

interface DeleteFormProps {
  data?: any;
  onClose: () => void;
}

const DeleteForm: React.FC<DeleteFormProps> = ({ data, onClose }) => {
  const dispatch = useDispatch();
  const { removeInvoicePayment, removeInvoicePaymentResult } = useInvoicePayment();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    removeInvoicePayment({ id: data.id, payload });
  };

  useEffect(() => {
    if (removeInvoicePaymentResult?.isSuccess) {
      onClose();
      dispatch(setFallback("invoice"));
    }
  }, [removeInvoicePaymentResult]);

  useEffect(() => {
    dispatch(setFallback(""));
  }, []);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Delete Payment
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
          isLoading={removeInvoicePaymentResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={removeInvoicePaymentResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default DeleteForm;
