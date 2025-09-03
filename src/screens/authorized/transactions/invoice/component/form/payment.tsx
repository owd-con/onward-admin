import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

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
import { UploaderSingle } from "@/components/file.upload";
import { setFallback } from "@/services/utils/slice";

interface PaymentFormProps {
  data?: any;
  receivable?: ReceivableData;
  onClose: () => void;
}

const PaymentForm = ({data, receivable, onClose }: PaymentFormProps) => {
  const dispatch = useDispatch();

  const FormState = useSelector((state: RootState) => state.form);

  const [reference_number, setReferenceNumber] = useState<string>("");
  const [payment_method, setPaymentMethod] = useState<string>("");
  const [paid_at, setPaidAt] = useState<Dayjs | null>(null);
  const [nominal, setNominal] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [attachment, setAttachment] = useState<string>("");

  const { createInvoicePayment, createInvoicePaymentResult, updateInvoicePayment, updateInvoicePaymentResult } = useInvoicePayment();

  const onSubmit = async () => {
    const payload = {
      receivable_id: receivable?.id ?? '',
      payment_method,
      paid_at: paid_at?.format('YYYY-MM-DD') ?? null,
      nominal: Number(nominal),
      note,
      reference_number,
      attachments: attachment ? [attachment]: []
    };

    if (data) {
      updateInvoicePayment({ id: data?.id, payload });
    } else {
      createInvoicePayment(payload);
    }
  };

  useEffect(() => {
    if (createInvoicePaymentResult?.isSuccess || updateInvoicePaymentResult?.isSuccess) {
      onClose();
      dispatch(setFallback("invoice"));
    }
  }, [createInvoicePaymentResult, updateInvoicePaymentResult]);

  useEffect(() => {
    if (data) {
     const pa = dayjs(data?.paid_at);

      setPaymentMethod(data?.payment_method ?? "");
      setNominal(data?.amount?.toString() ?? "");
      setNote(data?.note ?? "");
      setReferenceNumber(data?.reference_number ?? "");
      setPaidAt(pa ?? undefined);

      if (data?.attachments?.length > 0) {
        setAttachment(data?.attachments?.[0])
      }
    }
  }, [data]);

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
        <span className="relative before:h-1 before:w-15 before:bg-info before:absolute before:-bottom-2">
          {data ? "Update Payment" : "Create New Payment"}
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 scroll-smooth !max-h-[calc(100vh-300px)]">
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
            prefix="IDR"
            onChange={(v) => setNominal(v?.target?.value)}
            error={FormState?.errors?.nominal  as string | undefined}
          />

          <UploaderSingle
            label='Attachment'
            initialUrl={attachment}
            hint='Accept PDF / Image file, max (5Mb)'
            accept='application/pdf,image/*'
            onChange={(url) => setAttachment(url??'')}
            errorMsg={FormState?.errors?.attachment as string}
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
