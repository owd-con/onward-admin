import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  Button,
  Divider,
  Input,
  Modal,
} from "@/components";
import { useRefund } from "@/services/refund/hooks";

import type { RootState } from "@/services/store";
import type { RefundData } from "../type";

interface FormSectionProps {
  data?: RefundData;
  onClose: () => void;
}

const FormSection = ({
  data,
  onClose,
}: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);

  const [account_number, setAccountNumber] = useState<string>("");
  const [account_name, setAccountName] = useState<string>("");
  const [bank_name, setBankName] = useState<string>("");


  const {updateRefund, updateRefundResult } = useRefund();

  const onSubmit = async () => {
    const payload = {
      account_number,
      account_name,
      bank_name,
    }

    updateRefund({id: data?.id ?? '', payload });
  };

  useEffect(() => {
    if (updateRefundResult?.isSuccess) {
      onClose();
    }
  }, [updateRefundResult]);

  useEffect(() => {
    if (data) {
      setAccountName(data?.account_name??'');
      setAccountNumber(data?.account_number??'');
      setBankName(data?.bank_name??'');
    }

  }, [data])

  return (
    <Modal.Wrapper
      open
      onClose={() => onClose()}
      closeOnOutsideClick={false}
      className="lg:!max-w-3xl max-w-full"
    >
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:bg-primary before:absolute before:-bottom-2">
          Perbaharui Refund
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 overflow-auto scroll-smooth !max-h-[calc(100vh-300px)]">
        <Input
          label="Account Name"
          required
          value={account_name}
          onChange={(v) => setAccountName(v?.target?.value)}
          error={FormState?.errors?.account_name as string | undefined}
        />

        <Input
          label="Account Number"
          required
          value={account_number}
          onChange={(v) => setAccountNumber(v?.target?.value)}
          error={FormState?.errors?.account_number as string | undefined}
        />

        <Input
          label="Bank Name"
          required
          value={bank_name}
          onChange={(v) => setBankName(v?.target?.value)}
          error={FormState?.errors?.bank_name as string | undefined}
        />
      </Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="primary"
          shape="wide"
          onClick={onSubmit}
          isLoading={updateRefundResult?.isLoading}
        >
          Save
        </Button>
        <Button onClick={() => onClose()}>Cancel</Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default FormSection;
