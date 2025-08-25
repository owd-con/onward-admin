import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useCompanies } from "@/services/companies/hooks";
import type { ShipperData } from "../type";

interface DeleteFormProps {
  data?: ShipperData;
  onClose: () => void;
  onSuccess: () => void;
}

const DeleteForm: React.FC<DeleteFormProps> = ({ data, onSuccess, onClose }) => {
  const { removeCompanies, removeCompaniesResult } = useCompanies();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    removeCompanies({ id: data.id, payload });
  };

  useEffect(() => {
    if (removeCompaniesResult?.isSuccess) {
      onSuccess();
    }
  }, [removeCompaniesResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Delete Shipper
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
          isLoading={removeCompaniesResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={removeCompaniesResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default DeleteForm;
