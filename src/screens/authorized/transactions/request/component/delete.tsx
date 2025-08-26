import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useRequest } from "@/services/request/hooks";
import type { RequestData } from "./type";

interface DeleteFormProps {
  data?: RequestData;
  onClose: () => void;
}

const DeleteForm: React.FC<DeleteFormProps> = ({ data, onClose }) => {
  const { removeRequest, removeRequestResult } = useRequest();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    removeRequest({ id: data.id, payload });
  };

  useEffect(() => {
    if (removeRequestResult?.isSuccess) {
      onClose();
    }
  }, [removeRequestResult]);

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
          isLoading={removeRequestResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={removeRequestResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default DeleteForm;
