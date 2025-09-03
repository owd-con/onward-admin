import { useFormActions } from "../form/hooks";
import {
  useLazyGetCompaniesQuery,
  useLazyShowCompaniesQuery,
  useCreateCompaniesMutation,
  useUpdateCompaniesMutation,
  useAcceptCompaniesMutation,
  useRejectCompaniesMutation,
  useRemoveCompaniesMutation,
} from "./api";

export const useCompanies = () => {
  const { failureWithTimeout } = useFormActions();
  const [triggerGetCompanies, getCompaniesResult] = useLazyGetCompaniesQuery();
  const [triggerShowCompanies, showCompaniesResult] = useLazyShowCompaniesQuery();
  const [createCompaniesMutation, createCompaniesResult] = useCreateCompaniesMutation();
  const [updateCompaniesMutation, updateCompaniesResult] = useUpdateCompaniesMutation();
  const [acceptCompaniesMutation, acceptCompaniesResult] = useAcceptCompaniesMutation();
  const [rejectCompaniesMutation, rejectCompaniesResult] = useRejectCompaniesMutation();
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

  const acceptCompanies = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await acceptCompaniesMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const rejectCompanies = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await rejectCompaniesMutation({ id, payload }).unwrap();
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
    acceptCompanies,
    acceptCompaniesResult,
    rejectCompanies,
    rejectCompaniesResult,
    removeCompanies,
    removeCompaniesResult,
  };
};
