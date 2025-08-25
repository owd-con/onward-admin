import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useLazyGetServiceQuery,
  useLazyShowServiceQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useRemoveServiceMutation,
} from "./api";

export const useService = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetService, getServiceResult] = useLazyGetServiceQuery();
  const [triggerShowService, showServiceResult] = useLazyShowServiceQuery();
  const [createServiceMutation, createServiceResult] = useCreateServiceMutation();
  const [updateServiceMutation, updateServiceResult] = useUpdateServiceMutation();
  const [removeServiceMutation, removeServiceResult] = useRemoveServiceMutation();

  const getService = async (params: object) => {
    try {
      await triggerGetService(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const showService = async (id: string) => {
    try {
      await triggerShowService({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const createService = async (payload: object) => {
    try {
      await createServiceMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateService = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateServiceMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removeService = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await removeServiceMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getService,
    getServiceResult,
    showService,
    showServiceResult,
    createService,
    createServiceResult,
    updateService,
    updateServiceResult,
    removeService,
    removeServiceResult,
  };
};
