import { useEffect, useState } from "react";
import { Button, Divider, Modal } from "@/components";
import { useReceivable } from "@/services/receivable/hooks";
import type { OrderData } from "../type";
import dayjs from "dayjs";
import { useCompanies } from "@/services/companies/hooks";
import { setFallback } from "@/services/utils/slice";
import { useDispatch } from "react-redux";

interface InvoiceFormProps {
  data?: OrderData;
  onClose: () => void;
}

const InvoiceForm: React.FC<InvoiceFormProps> = ({ data, onClose }) => {
  const dispatch = useDispatch();
  const [company, setCompany] = useState<any>(null);

  const { createReceivable, createReceivableResult } = useReceivable();

  const { showCompanies, showCompaniesResult } = useCompanies();

  const now = dayjs();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {
      company_id: data?.company?.id,
      order_id: data?.id,
      schedule_at: now?.format('YYYY-MM-DD'),
      terms_of_payment: company?.terms_of_payment == 0 ? 30 : company?.terms_of_payment,
      billing_address: company?.address,
      total_charges: data?.total_charges
    };
    createReceivable(payload);
  };

  useEffect(() => {
    if (createReceivableResult?.isSuccess) {
      onClose();
      dispatch(setFallback("order"))
    }
  }, [createReceivableResult]);

  useEffect(() => {
    if (data) {
      showCompanies(data?.company?.id);
    }
  }, [data])

  useEffect(() => {
    if (showCompaniesResult?.isSuccess) {
      setCompany(showCompaniesResult?.data?.data);
    }

  }, [showCompaniesResult]);

  useEffect(() => {
    dispatch(setFallback(""))
  }, [])

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-info before:absolute before:-bottom-2">
          Create Invoice
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body>Are you sure ?</Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="info"
          shape="wide"
          onClick={onSubmit}
          isLoading={createReceivableResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={createReceivableResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default InvoiceForm;
