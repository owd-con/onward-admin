import { useEffect } from "react";
import { Button, Divider, Modal } from "../../../../components";
import { useUsers } from "../../../../services/users/hooks";
import type { UserData } from "./type";

interface DeleteFormProps {
  data?: UserData;
  onClose: () => void;
}

const DeleteForm: React.FC<DeleteFormProps> = ({ data, onClose }) => {
  const { removeUser, removeUserResult } = useUsers();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    removeUser({ id: data.id, payload });
  };

  useEffect(() => {
    if (removeUserResult?.isSuccess) {
      onClose();
    }
  }, [removeUserResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Delete User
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
          isLoading={removeUserResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={removeUserResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default DeleteForm;
