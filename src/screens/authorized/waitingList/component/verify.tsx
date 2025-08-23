import { useEffect } from "react";
import { Button, Divider, Modal } from "../../../../components";
import { useSubscribe } from "../../../../services/subscribe/hooks";
import type { WaitingListData } from "./type";

interface VerifyFormProps {
  data?: WaitingListData;
  onClose: () => void;
}

const VerifyForm: React.FC<VerifyFormProps> = ({ data, onClose }) => {
  const { verifySubscribe, verifySubscribeResult } = useSubscribe();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    verifySubscribe({ id: data.id, payload });
  };

  useEffect(() => {
    if (verifySubscribeResult?.isSuccess) {
      onClose();
    }
  }, [verifySubscribeResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-success before:absolute before:-bottom-2">
          Verifikasi User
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
          isLoading={verifySubscribeResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={verifySubscribeResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default VerifyForm;
