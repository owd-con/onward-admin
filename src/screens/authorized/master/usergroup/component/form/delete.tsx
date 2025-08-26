import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useUsergroup } from "@/services/usergroup/hooks";
import type { UsergroupData } from "../type";

interface DeleteFormProps {
  data?: UsergroupData;
  onClose: () => void;
}

const DeleteForm: React.FC<DeleteFormProps> = ({ data, onClose }) => {
  const { removeUsergroup, removeUsergroupResult } = useUsergroup();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    removeUsergroup({ id: data.id, payload });
  };

  useEffect(() => {
    if (removeUsergroupResult?.isSuccess) {
      onClose();
    }
  }, [removeUsergroupResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Delete Usergroup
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
          isLoading={removeUsergroupResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={removeUsergroupResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default DeleteForm;
