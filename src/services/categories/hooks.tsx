import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useLazyGetCategoriesQuery,
  useLazyShowCategoriesQuery,
  useCreateCategoriesMutation,
  useUpdateCategoriesMutation,
  useRemoveCategoriesMutation,
} from "./api";

export const useCategories = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetCategories, getCategoriesResult] = useLazyGetCategoriesQuery();
  const [triggerShowCategories, showCategoriesResult] = useLazyShowCategoriesQuery();
  const [createCategoriesMutation, createCategoriesResult] = useCreateCategoriesMutation();
  const [updateCategoriesMutation, updateCategoriesResult] = useUpdateCategoriesMutation();
  const [removeCategoriesMutation, removeCategoriesResult] = useRemoveCategoriesMutation();

  const getCategories = async (params: object) => {
    try {
      await triggerGetCategories(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const showCategories = async (id: string) => {
    try {
      await triggerShowCategories({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const createCategories = async (payload: object) => {
    try {
      await createCategoriesMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateCategories = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateCategoriesMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removeCategories = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await removeCategoriesMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getCategories,
    getCategoriesResult,
    showCategories,
    showCategoriesResult,
    createCategories,
    createCategoriesResult,
    updateCategories,
    updateCategoriesResult,
    removeCategories,
    removeCategoriesResult,
  };
};
