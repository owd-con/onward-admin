import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useLazyGetPayableQuery,
  useLazyShowPayableQuery,
  useCreatePayableMutation,
  useUpdatePayableMutation,
  useRemovePayableMutation,
} from "./api";

export const usePayable = () => {

  const { failureWithTimeout } = useFormActions();
  const [triggerGetPayable, getPayableResult] = useLazyGetPayableQuery();
  const [triggerShowPayable, showPayableResult] = useLazyShowPayableQuery();
  const [createPayableMutation, createPayableResult] = useCreatePayableMutation();
  const [updatePayableMutation, updatePayableResult] = useUpdatePayableMutation();
  const [removePayableMutation, removePayableResult] = useRemovePayableMutation();

  const getPayable = async (params: object) => {
    try {
      await triggerGetPayable(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const showPayable = async (id: string) => {
    try {
      await triggerShowPayable({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const createPayable = async (payload: object) => {
    try {
      await createPayableMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updatePayable = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updatePayableMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removePayable = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await removePayableMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getPayable,
    getPayableResult,
    showPayable,
    showPayableResult,
    createPayable,
    createPayableResult,
    updatePayable,
    updatePayableResult,
    removePayable,
    removePayableResult,
  };
};
