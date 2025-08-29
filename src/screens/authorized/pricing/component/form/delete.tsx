import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { usePricing } from "@/services/pricing/hooks";
import type { PricingData } from "../type";

interface DeleteFormProps {
  data?: PricingData;
  onClose: () => void;
}

const DeleteForm: React.FC<DeleteFormProps> = ({ data, onClose }) => {
  const { removePricing, removePricingResult } = usePricing();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    removePricing({ id: data.id, payload });
  };

  useEffect(() => {
    if (removePricingResult?.isSuccess) {
      onClose();
    }
  }, [removePricingResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Delete Bank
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
          isLoading={removePricingResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={removePricingResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default DeleteForm;
