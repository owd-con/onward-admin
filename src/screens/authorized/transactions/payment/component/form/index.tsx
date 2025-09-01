import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  Button,
  Divider,
  Modal,
} from "@/components";
import SelectDropdown from '@/components/select-dropdown';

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

  const [selectedBank, setSelectedBank] = useState<any | null>(null);

  const { getBank, getBankResult} = useBank();
  const {payPayment, payPaymentResult } = usePayment();

  const onSubmit = async () => {
    const payload = {
      bank_id: selectedBank?.id ?? '',
    }

    payPayment({ id: data?.id ?? '', payload });
  };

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
        <SelectDropdown<any>
          label="Bank"
          placeholder="Select Bank"
          value={selectedBank}
          onChange={setSelectedBank}
          onClear={() => setSelectedBank(null)}
          getLabel={(item) => item.name ?? ''}
          renderItem={(item) => (
            <div className="flex place-items-center place-content-between">
              {item.name}
              <span className="text-base-content/50 capitalize">{item?.payment_type?.replace('_', ' ')}</span>
            </div>
          )}
          fetchData={(page: number, search?:string) => getBank({page, search})}
          hook={getBankResult}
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
