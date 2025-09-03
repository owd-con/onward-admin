import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useCompanies } from "@/services/companies/hooks";
import type { CompanyData } from "../type";

interface AcceptFormProps {
  data?: CompanyData;
  onClose: () => void;
}

const AcceptForm: React.FC<AcceptFormProps> = ({ data, onClose }) => {
  const { acceptCompanies, acceptCompaniesResult } = useCompanies();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    acceptCompanies({ id: data.id, payload });
  };

  useEffect(() => {
    if (acceptCompaniesResult?.isSuccess) {
      onClose();
    }
  }, [acceptCompaniesResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-success before:absolute before:-bottom-2">
          Accept Dokumen Carrier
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
          isLoading={acceptCompaniesResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={acceptCompaniesResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default AcceptForm;
