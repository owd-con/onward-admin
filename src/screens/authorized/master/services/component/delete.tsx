import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useService } from "@/services/service/hooks";
import type { ServiceData } from "./type";

interface DeleteFormProps {
  data?: ServiceData;
  onClose: () => void;
}

const DeleteForm: React.FC<DeleteFormProps> = ({ data, onClose }) => {
  const { removeService, removeServiceResult } = useService();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    removeService({ id: data.id, payload });
  };

  useEffect(() => {
    if (removeServiceResult?.isSuccess) {
      onClose();
    }
  }, [removeServiceResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Delete Service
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
          isLoading={removeServiceResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={removeServiceResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default DeleteForm;
