import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  Button,
  Divider,
  Modal,
  Select,
  type SelectOption,
} from "@/components";
import { useBank } from "@/services/bank/hooks";
import { usePayment } from "@/services/payment/hooks";

import type { RootState } from "@/services/store";
import { type PaymentData} from "../type";

interface FormSectionProps {
  data?: PaymentData;
  onClose: () => void;
}

const FormSection = ({
  data,
  onClose,
}: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);

  const [banks, setBanks] = useState<Array<SelectOption>>([]);


  const [bank_id, setBankID] = useState<string>("");

  const { getBank, getBankResult} = useBank();

  const {payPayment, payPaymentResult } = usePayment();

  const onSubmit = async () => {
    const payload = {
      bank_id,
    }

    payPayment({ id: data?.id ?? '', payload });
  };

  useEffect(() => {
    getBank({});
  }, []);

  useEffect(() => {
    if (getBankResult?.isSuccess) {
      const u: SelectOption[] = [{label: "Choose One", value: "", disabled: true}];

      getBankResult?.data?.data?.forEach(
        (e: { name: string; id: string }) => {
          u.push({
            label: e?.name,
            value: e?.id,
          });
        }
      );

      setBanks(u);
    }
  }, [getBankResult]);

  useEffect(() => {
    if (payPaymentResult?.isSuccess) {
      onClose();
    }
  }, [payPaymentResult]);

  return (
    <Modal.Wrapper
      open
      onClose={() => onClose()}
      closeOnOutsideClick={false}
      className="lg:!max-w-3xl max-w-full"
    >
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:bg-primary before:absolute before:-bottom-2">
          Pay Payment
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 overflow-auto scroll-smooth !max-h-[calc(100vh-300px)]">
        <Select
          label="Bank"
          className="capitalize"
          required
          options={banks}
          value={bank_id}
          onChange={(e) => setBankID(e?.target?.value)}
          error={FormState?.errors?.bank_id as string | undefined}
        />
      </Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="primary"
          shape="wide"
          onClick={onSubmit}
          isLoading={payPaymentResult?.isLoading}
        >
          Save
        </Button>
        <Button onClick={() => onClose()}>Cancel</Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default FormSection;
