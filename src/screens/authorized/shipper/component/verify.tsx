import { useEffect } from "react";
import { Button, Divider, Modal } from "../../../../components";
import { useCompanies } from "../../../../services/companies/hooks";
import type { ShipperData } from "./type";

interface VerifyFormProps {
  data?: ShipperData;
  onClose: () => void;
}

const VerifyForm: React.FC<VerifyFormProps> = ({ data, onClose }) => {
  const { verifyCompanies, verifyCompaniesResult } = useCompanies();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    verifyCompanies({ id: data.id, payload });
  };

  useEffect(() => {
    if (verifyCompaniesResult?.isSuccess) {
      onClose();
    }
  }, [verifyCompaniesResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-success before:absolute before:-bottom-2">
          Verify Dokumen Shipper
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
          isLoading={verifyCompaniesResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={verifyCompaniesResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default VerifyForm;
