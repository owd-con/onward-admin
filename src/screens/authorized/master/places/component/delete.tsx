import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useArea } from "@/services/area/hooks";
import type { PlacesData } from "./type";

interface DeleteFormProps {
  data?: PlacesData;
  onClose: () => void;
}

const DeleteForm: React.FC<DeleteFormProps> = ({ data, onClose }) => {
  const { removeArea, removeAreaResult } = useArea();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    removeArea({ id: data.id, payload });
  };

  useEffect(() => {
    if (removeAreaResult?.isSuccess) {
      onClose();
    }
  }, [removeAreaResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Delete Places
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
          isLoading={removeAreaResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={removeAreaResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default DeleteForm;
