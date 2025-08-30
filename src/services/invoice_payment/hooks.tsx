import { useFormActions } from "../form/hooks";
import {
  useLazyGetInvoicePaymentQuery,
  useLazyShowInvoicePaymentQuery,
  useCreateInvoicePaymentMutation,
  useUpdateInvoicePaymentMutation,
  useRemoveInvoicePaymentMutation,
} from "./api";

export const useInvoicePayment = () => {
  const { failureWithTimeout } = useFormActions();
  const [triggerGetInvoicePayment, getInvoicePaymentResult] = useLazyGetInvoicePaymentQuery();
  const [triggerShowInvoicePayment, showInvoicePaymentResult] = useLazyShowInvoicePaymentQuery();
  const [createInvoicePaymentMutation, createInvoicePaymentResult] = useCreateInvoicePaymentMutation();
  const [updateInvoicePaymentMutation, updateInvoicePaymentResult] = useUpdateInvoicePaymentMutation();
  const [removeInvoicePaymentMutation, removeInvoicePaymentResult] = useRemoveInvoicePaymentMutation();

  const getInvoicePayment = async (params: object) => {
    try {
      await triggerGetInvoicePayment(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const showInvoicePayment = async (id: string) => {
    try {
      await triggerShowInvoicePayment({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const createInvoicePayment = async (payload: object) => {
    try {
      await createInvoicePaymentMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateInvoicePayment = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateInvoicePaymentMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removeInvoicePayment = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await removeInvoicePaymentMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getInvoicePayment,
    getInvoicePaymentResult,
    showInvoicePayment,
    showInvoicePaymentResult,
    createInvoicePayment,
    createInvoicePaymentResult,
    updateInvoicePayment,
    updateInvoicePaymentResult,
    removeInvoicePayment,
    removeInvoicePaymentResult,
  };
};
