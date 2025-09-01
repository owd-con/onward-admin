import { useFormActions } from "../form/hooks";
import {
  usePayPaymentMutation,
  usePaidPaymentMutation,
} from "./api";

export const usePayment = () => {
  const { failureWithTimeout } = useFormActions();
  const [payPaymentMutation, payPaymentResult] = usePayPaymentMutation();
  const [paidPaymentMutation, paidPaymentResult] = usePaidPaymentMutation();

  const payPayment = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await payPaymentMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const paidPayment = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await paidPaymentMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    payPayment,
    payPaymentResult,
    paidPayment,
    paidPaymentResult
  };
};
