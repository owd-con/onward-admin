import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useReceivable } from "@/services/receivable/hooks";
import type { ReceivableData } from "./type";

interface PublishFormProps {
  data?: ReceivableData;
  onClose: () => void;
}

const PublishForm: React.FC<PublishFormProps> = ({ data, onClose }) => {
  const { publishReceivable, publishReceivableResult } = useReceivable();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    publishReceivable({ id: data.id, payload });
  };

  useEffect(() => {
    if (publishReceivableResult?.isSuccess) {
      onClose();
    }
  }, [publishReceivableResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Publish Invoice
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
          isLoading={publishReceivableResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={publishReceivableResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default PublishForm;
