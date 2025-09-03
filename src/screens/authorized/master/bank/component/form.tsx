import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import {
  Button,
  Divider,
  Input,
  Modal,
} from "@/components";
import SelectDropdown from '@/components/select-dropdown';

import { useBank } from "@/services/bank/hooks";
import type { RootState } from "@/services/store";
import { paymentTypeOptions, type BankData } from "./type";
import { UploaderSingle } from "@/components/file.upload";

interface FormSectionProps {
  data?: BankData;
  onClose: () => void;
}

const FormSection = ({ data, onClose }: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);

  const [logo, setLogo] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [payment_type, setPaymentType] = useState<string>("");
  const [account_number, setAccountNumber] = useState<string>("");

  const { createBank, createBankResult, updateBank, updateBankResult } = useBank();

  const onSubmit = async () => {
    const payload = {
      logo,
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
      setLogo(data?.logo ?? "");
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
          <UploaderSingle
            label='Logo'
            initialUrl={logo}
            hint='Image file, max (5Mb)'
            accept='image/*'
            onChange={(url) => setLogo(url??'')}
            errorMsg={FormState?.errors?.attachment as string}
          />

          <Input
            label="Name"
            required
            value={name}
            onChange={(v) => setName(v?.target?.value)}
            error={FormState?.errors?.name as string | undefined}
          />

          <SelectDropdown<{ label: string; value: string }>
            label="Payment Type"
            placeholder="Select Payment Type"
            value={paymentTypeOptions.find((opt) => opt.value === payment_type) ?? null}
            onChange={(opt) => setPaymentType(opt.value)}
            onClear={() => setPaymentType('')}
            getLabel={(opt) => opt.label}
            data={paymentTypeOptions}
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
