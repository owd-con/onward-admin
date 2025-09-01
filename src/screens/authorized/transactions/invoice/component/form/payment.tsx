import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import {
  Button,
  DatePicker,
  Divider,
  Input,
  Modal,
} from "@/components";

import { useInvoicePayment } from "@/services/invoice_payment/hooks";

import type { RootState } from "@/services/store";
import SelectDropdown from '@/components/select-dropdown';
import { paymentMethodOptions, type ReceivableData } from "../type";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";

interface PaymentFormProps {
  data?: any;
  receivable?: ReceivableData;
  onClose: () => void;
  onSuccess: () => void;
}

const PaymentForm = ({data, receivable, onClose, onSuccess }: PaymentFormProps) => {
  const FormState = useSelector((state: RootState) => state.form);

  const [reference_number, setReferenceNumber] = useState<string>("");
  const [payment_method, setPaymentMethod] = useState<string>("");
  const [paid_at, setPaidAt] = useState<Dayjs | null>(null);
  const [nominal, setNominal] = useState<number>(0);
  const [note, setNote] = useState<string>("");

  const { createInvoicePayment, createInvoicePaymentResult, updateInvoicePayment, updateInvoicePaymentResult } = useInvoicePayment();

  const onSubmit = async () => {
    const payload = {
      receivable_id: receivable?.id ?? '',
      payment_method,
      paid_at: paid_at?.format('YYYY-MM-DD') ?? null,
      nominal,
      note,
      reference_number
    };

    if (data) {
      updateInvoicePayment({ id: data?.id, payload });
    } else {
      createInvoicePayment(payload);
    }
  };

  useEffect(() => {
    if (createInvoicePaymentResult?.isSuccess || updateInvoicePaymentResult?.isSuccess) {
      onSuccess();
    }
  }, [createInvoicePaymentResult, updateInvoicePaymentResult]);

  useEffect(() => {
    if (data) {
     const pa = dayjs(data?.paid_at);


      setPaymentMethod(data?.payment_method ?? "");
      setNominal(data?.amount ?? 0);
      setNote(data?.note ?? "");
      setReferenceNumber(data?.reference_number ?? "");
      setPaidAt(pa ?? undefined);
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
        <span className="relative before:h-1 before:w-15 before:bg-info before:absolute before:-bottom-2">
          {data ? "Update Payment" : "Create New Payment"}
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 overflow-auto scroll-smooth !max-h-[calc(100vh-300px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 ">
          <SelectDropdown<{ label: string; value: string }>
            label="Payment Method"
            placeholder="Select Payment Method"
            value={paymentMethodOptions.find((opt) => opt.value === payment_method) ?? null}
            onChange={(opt) => setPaymentMethod(opt.value)}
            onClear={() => setPaymentMethod('')}
            getLabel={(opt) => opt.label}
            data={paymentMethodOptions}
            error={FormState?.errors?.payment_method as string | undefined}
            required
          />

          <Input
            label="Reference Number"
            value={reference_number}
            onChange={(v) => setReferenceNumber(v?.target?.value)}
            error={FormState?.errors?.reference_number  as string | undefined}
          />

          <DatePicker
            label="Payment Date"
            value={paid_at || undefined}
            onChange={(e) => setPaidAt(e as Dayjs)}
            placeholder="Payment Date"
            required
            error={FormState?.errors?.paid_at as string | undefined}
          />

          <Input
            label="Nominal"
            type="currency"
            required
            value={nominal}
            onChange={(v) => setNominal(Number(v?.target?.value))}
            error={FormState?.errors?.nominal  as string | undefined}
          />

          <Input
            label="Note"
            type="textarea"
            value={note}
            onChange={(v) => setNote(v?.target?.value)}
            error={FormState?.errors?.note  as string | undefined}
          />
        </div>
      </Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="info"
          shape="wide"
          onClick={onSubmit}
          isLoading={createInvoicePaymentResult?.isLoading || updateInvoicePaymentResult?.isLoading}
        >
          Save
        </Button>
        <Button onClick={() => onClose()}>Cancel</Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default PaymentForm;
