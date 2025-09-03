import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useCompanies } from "@/services/companies/hooks";
import type { CompanyData } from "../type";

interface RejectFormProps {
  data?: CompanyData;
  onClose: () => void;
}

const RejectForm: React.FC<RejectFormProps> = ({ data, onClose }) => {
  const { rejectCompanies, rejectCompaniesResult } = useCompanies();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    rejectCompanies({ id: data.id, payload });
  };

  useEffect(() => {
    if (rejectCompaniesResult?.isSuccess) {
      onClose();
    }
  }, [rejectCompaniesResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Reject Dokumen Carrier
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
          isLoading={rejectCompaniesResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={rejectCompaniesResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default RejectForm;
