import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useBank } from "@/services/bank/hooks";
import type { BankData } from "./type";

interface DeleteFormProps {
  data?: BankData;
  onClose: () => void;
}

const DeleteForm: React.FC<DeleteFormProps> = ({ data, onClose }) => {
  const { removeBank, removeBankResult } = useBank();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    removeBank({ id: data.id, payload });
  };

  useEffect(() => {
    if (removeBankResult?.isSuccess) {
      onClose();
    }
  }, [removeBankResult]);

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
          isLoading={removeBankResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={removeBankResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default DeleteForm;
