import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useLazyGetCompaniesQuery,
  useLazyShowCompaniesQuery,
  useCreateCompaniesMutation,
  useUpdateCompaniesMutation,
  useVerifyCompaniesMutation,
  useRemoveCompaniesMutation,
} from "./api";

export const useCompanies = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetCompanies, getCompaniesResult] = useLazyGetCompaniesQuery();
  const [triggerShowCompanies, showCompaniesResult] = useLazyShowCompaniesQuery();
  const [createCompaniesMutation, createCompaniesResult] = useCreateCompaniesMutation();
  const [updateCompaniesMutation, updateCompaniesResult] = useUpdateCompaniesMutation();
  const [verifyCompaniesMutation, verifyCompaniesResult] = useVerifyCompaniesMutation();
  const [removeCompaniesMutation, removeCompaniesResult] = useRemoveCompaniesMutation();

  const getCompanies = async (params: object) => {
    try {
      await triggerGetCompanies(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const showCompanies = async (id: string) => {
    try {
      await triggerShowCompanies({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const createCompanies = async (payload: object) => {
    try {
      await createCompaniesMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateCompanies = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateCompaniesMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const verifyCompanies = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await verifyCompaniesMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removeCompanies = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await removeCompaniesMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getCompanies,
    getCompaniesResult,
    showCompanies,
    showCompaniesResult,
    createCompanies,
    createCompaniesResult,
    updateCompanies,
    updateCompaniesResult,
    verifyCompanies,
    verifyCompaniesResult,
    removeCompanies,
    removeCompaniesResult,
  };
};
