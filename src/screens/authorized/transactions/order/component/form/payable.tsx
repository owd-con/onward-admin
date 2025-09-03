import { useEffect, useState } from "react";
import { Button, Divider, Modal } from "@/components";
import { usePayable } from "@/services/payable/hooks";
import type { OrderData } from "../type";
import { useCompanies } from "@/services/companies/hooks";
import dayjs from "dayjs";
import { setFallback } from "@/services/utils/slice";
import { useDispatch } from "react-redux";

interface PayableFormProps {
  data?: OrderData;
  onClose: () => void;
}

const PayableForm: React.FC<PayableFormProps> = ({ data, onClose }) => {
  const dispatch = useDispatch();

  const [vendorCompany, setVendorCompany] = useState<any>(null);

  const { createPayable, createPayableResult } = usePayable();

  const { showCompanies, showCompaniesResult } = useCompanies();

  const now = dayjs();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {
      company_id: vendorCompany?.id,
      vendor_id: data?.vendor?.id,
      order_id: data?.id,
      schedule_at: now?.format('YYYY-MM-DD'),
      terms_of_payment: vendorCompany?.terms_of_payment == 0 ? 30 : vendorCompany?.terms_of_payment,
      total_charges: data?.total_charges
    };

    createPayable(payload);
  };

  useEffect(() => {
    if (createPayableResult?.isSuccess) {
      onClose();
      dispatch(setFallback("order"));
    }
  }, [createPayableResult]);

  useEffect(() => {
    if (data) {
      showCompanies(data?.vendor?.partner?.id);
    }
  }, [data])

  useEffect(() => {
    if (showCompaniesResult?.isSuccess) {
      setVendorCompany(showCompaniesResult?.data?.data);
    }

  }, [showCompaniesResult])

  useEffect(() => {
    dispatch(setFallback(""));
  }, [])

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-warning before:absolute before:-bottom-2">
          Create Payable
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body>Are you sure ?</Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="warning"
          shape="wide"
          onClick={onSubmit}
          isLoading={createPayableResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={createPayableResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default PayableForm;
