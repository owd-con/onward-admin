import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useLazyFindAreaQuery,
  useLazyGetAreaQuery,
  useLazyShowAreaQuery,
  useCreateAreaMutation,
  useUpdateAreaMutation,
  useRemoveAreaMutation,
} from "./api";

export const useArea = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerFindArea, getFindResult] = useLazyFindAreaQuery();
  const [triggerGetArea, getAreaResult] = useLazyGetAreaQuery();
  const [triggerShowArea, showAreaResult] = useLazyShowAreaQuery();
  const [createAreaMutation, createAreaResult] = useCreateAreaMutation();
  const [updateAreaMutation, updateAreaResult] = useUpdateAreaMutation();
  const [removeAreaMutation, removeAreaResult] = useRemoveAreaMutation();

  const getFind = async (params: object) => {
    try {
      await triggerFindArea(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const getArea = async (params: object) => {
    try {
      await triggerGetArea(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const showArea = async (id: string) => {
    try {
      await triggerShowArea({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const createArea = async (payload: object) => {
    try {
      await createAreaMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateArea = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateAreaMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removeArea = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await removeAreaMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getFind,
    getFindResult,
    getArea,
    getAreaResult,
    showArea,
    showAreaResult,
    createArea,
    createAreaResult,
    updateArea,
    updateAreaResult,
    removeArea,
    removeAreaResult,
  };
};
