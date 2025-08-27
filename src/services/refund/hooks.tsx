import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useUpdateRefundMutation,
  usePaidRefundMutation,
} from "./api";

export const useRefund = () => {

  const { failureWithTimeout } = useFormActions();
  const [updateRefundMutation, updateRefundResult] = useUpdateRefundMutation();
  const [paidRefundMutation, paidRefundResult] = usePaidRefundMutation();


  const updateRefund = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateRefundMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const paidRefund = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await paidRefundMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    updateRefund,
    updateRefundResult,
    paidRefund,
    paidRefundResult,
  };
};
