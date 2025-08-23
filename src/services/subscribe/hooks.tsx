import { useFormActions } from "../form/hooks";
import {
  useLazyGetSubscribeQuery,
  useVerifySubscribeMutation,
} from "./api";

export const useSubscribe = () => {
  const { failureWithTimeout } = useFormActions();
  const [triggerGetSubscribe, getSubscribeResult] = useLazyGetSubscribeQuery();
  const [verifySubscribeMutation, verifySubscribeResult] = useVerifySubscribeMutation();

  const getSubscribe = async (params: object) => {
    try {
      await triggerGetSubscribe(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const verifySubscribe = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await verifySubscribeMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };
  return {
    getSubscribe,
    getSubscribeResult,
    verifySubscribe,
    verifySubscribeResult,
  };
};
