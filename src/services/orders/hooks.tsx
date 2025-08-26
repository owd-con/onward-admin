import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useLazyGetOrdersQuery,
  useLazyShowOrdersQuery,
  useCreateOrdersMutation,
  useUpdateOrdersMutation,
  useRemoveOrdersMutation,
  useRefundOrdersMutation,
} from "./api";

export const useOrders = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetOrders, getOrdersResult] = useLazyGetOrdersQuery();
  const [triggerShowOrders, showOrdersResult] = useLazyShowOrdersQuery();
  const [createOrdersMutation, createOrdersResult] = useCreateOrdersMutation();
  const [updateOrdersMutation, updateOrdersResult] = useUpdateOrdersMutation();
  const [removeOrdersMutation, removeOrdersResult] = useRemoveOrdersMutation();
  const [refundOrdersMutation, refundOrdersResult] = useRefundOrdersMutation();

  const getOrders = async (params: object) => {
    try {
      await triggerGetOrders(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const showOrders = async (id: string) => {
    try {
      await triggerShowOrders({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const createOrders = async (payload: object) => {
    try {
      await createOrdersMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateOrders = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateOrdersMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removeOrders = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await removeOrdersMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const refundOrders = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await refundOrdersMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getOrders,
    getOrdersResult,
    showOrders,
    showOrdersResult,
    createOrders,
    createOrdersResult,
    updateOrders,
    updateOrdersResult,
    removeOrders,
    removeOrdersResult,
    refundOrders,
    refundOrdersResult,
  };
};
