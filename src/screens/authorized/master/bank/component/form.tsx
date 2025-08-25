import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import {
  Button,
  Divider,
  Input,
  Modal,
  Select,
} from "@/components";
import { useBank } from "@/services/bank/hooks";
import type { RootState } from "@/services/store";
import CategorySelect from "@/components/select-remote/category";

import type { BankData } from "./type";

interface FormSectionProps {
  data?: BankData;
  onClose: () => void;
}

const FormSection = ({ data, onClose }: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);

  const [name, setName] = useState<string>("");
  const [payment_type, setPaymentType] = useState<string>("");
  const [account_number, setAccountNumber] = useState<string>("");

  const { createBank, createBankResult, updateBank, updateBankResult } = useBank();

  const onSubmit = async () => {
    const payload = {
      name,
      payment_type,
      account_number,
    };

    if (data) {
      updateBank({ id: data?.id, payload });
    } else {
      createBank(payload);
    }
  };

  useEffect(() => {
    if (createBankResult?.isSuccess || updateBankResult?.isSuccess) {
      onClose();
    }
  }, [createBankResult, updateBankResult]);

  useEffect(() => {
    if (data) {
      setName(data?.name ?? "");
      setPaymentType(data?.payment_type ?? "");
      setAccountNumber(data?.account_number ?? "");
    }
  }, [data]);

  return (
    <Modal.Wrapper
      open
      onClose={() => onClose()}
      closeOnOutsideClick={false}
      className="lg:!max-w-3xl max-w-full"
    >
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:bg-primary before:absolute before:-bottom-2">
          {data ? "Update Bank" : "Create New Bank"}
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 overflow-auto scroll-smooth !max-h-[calc(100vh-300px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 ">
          <Input
            label="Name"
            required
            value={name}
            onChange={(v) => setName(v?.target?.value)}
            error={FormState?.errors?.name as string | undefined}
          />

          <Select
            label="Payment Type"
            className="capitalize"
            options={[
              { label: "Choose One", value: "" },
              { label: "Manual Transfer", value: "manual_transfer" },
              { label: "Bank Transfer", value: "bank_transfer" },
              { label: "QRIS", value: "qris" },
              { label: "Gopay", value: "gopay" },
              { label: "shopeepay", value: "shopeepay" },
              { label: "Mandiri Va", value: "echannel" },
            ]}
            value={payment_type}
            onChange={(e) => setPaymentType(e?.target?.value)}
            error={FormState?.errors?.payment_type as string | undefined}
          />

          {payment_type == 'manual_transfer' && (
            <Input
              label="Account Number"
              required
              value={account_number}
              onChange={(v) => setAccountNumber(v?.target?.value)}
              error={FormState?.errors?.account_number as string | undefined}
            />
          )}
        </div>
      </Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="primary"
          shape="wide"
          onClick={onSubmit}
          isLoading={createBankResult?.isLoading || updateBankResult?.isLoading}
        >
          Save
        </Button>
        <Button onClick={() => onClose()}>Cancel</Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default FormSection;
