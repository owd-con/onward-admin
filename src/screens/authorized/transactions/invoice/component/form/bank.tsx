import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Button,
  Divider,
  Modal,
} from "@/components";
import SelectDropdown from '@/components/select-dropdown';

import { useBank } from "@/services/bank/hooks";
import { useReceivable } from "@/services/receivable/hooks";

import type { RootState } from "@/services/store";
import { type ReceivableData} from "../type";
import { setFallback } from "@/services/utils/slice";

interface BankFormProps {
  data?: ReceivableData;
  onClose: () => void;
}

const BankForm = ({
  data,
  onClose,
}: BankFormProps) => {
  const dispatch = useDispatch();
  const FormState = useSelector((state: RootState) => state.form);

  const [selectedBank, setSelectedBank] = useState<any | null>(null);

  const { getBank, getBankResult} = useBank();
  const {paymentReceivable, paymentReceivableResult } = useReceivable();

  const onSubmit = async () => {
    const payload = {
      bank_id: selectedBank?.id ?? '',
    }

    paymentReceivable({ id: data?.id ?? '', payload });
  };

  useEffect(() => {
    if (paymentReceivableResult?.isSuccess) {
      onClose();
      dispatch(setFallback("invoice"));
    }
  }, [paymentReceivableResult]);

  useEffect(() => {
    dispatch(setFallback(""));
  }, []);

  return (
    <Modal.Wrapper
      open
      onClose={() => onClose()}
      closeOnOutsideClick={false}
      className="lg:!max-w-3xl max-w-full"
    >
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:bg-primary before:absolute before:-bottom-2">
          Pay Invoice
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
          isLoading={paymentReceivableResult?.isLoading}
        >
          Save
        </Button>
        <Button onClick={() => onClose()}>Cancel</Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default BankForm;
