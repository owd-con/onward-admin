import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  usePayPaymentMutation,
} from "./api";

export const usePayment = () => {
  const { failureWithTimeout } = useFormActions();
  const [payPaymentMutation, payPaymentResult] = usePayPaymentMutation();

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

  return {
    payPayment,
    payPaymentResult
  };
};
