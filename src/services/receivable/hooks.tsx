import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useLazyGetReceivableQuery,
  useLazyShowReceivableQuery,
  useCreateReceivableMutation,
  useUpdateReceivableMutation,
  useRemoveReceivableMutation,
  usePublishReceivableMutation,
} from "./api";

export const useReceivable = () => {

  const { failureWithTimeout } = useFormActions();
  const [triggerGetReceivable, getReceivableResult] = useLazyGetReceivableQuery();
  const [triggerShowReceivable, showReceivableResult] = useLazyShowReceivableQuery();
  const [createReceivableMutation, createReceivableResult] = useCreateReceivableMutation();
  const [updateReceivableMutation, updateReceivableResult] = useUpdateReceivableMutation();
  const [removeReceivableMutation, removeReceivableResult] = useRemoveReceivableMutation();
  const [publishReceivableMutation, publishReceivableResult] = usePublishReceivableMutation();

  const getReceivable = async (params: object) => {
    try {
      await triggerGetReceivable(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const showReceivable = async (id: string) => {
    try {
      await triggerShowReceivable({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const createReceivable = async (payload: object) => {
    try {
      await createReceivableMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateReceivable = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateReceivableMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removeReceivable = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await removeReceivableMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const publishReceivable = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await publishReceivableMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getReceivable,
    getReceivableResult,
    showReceivable,
    showReceivableResult,
    createReceivable,
    createReceivableResult,
    updateReceivable,
    updateReceivableResult,
    removeReceivable,
    removeReceivableResult,
    publishReceivable,
    publishReceivableResult,
  };
};
