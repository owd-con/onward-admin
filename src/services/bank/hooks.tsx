import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useLazyGetBankQuery,
  useLazyShowBankQuery,
  useCreateBankMutation,
  useUpdateBankMutation,
  useRemoveBankMutation,
} from "./api";

export const useBank = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetBank, getBankResult] = useLazyGetBankQuery();
  const [triggerShowBank, showBankResult] = useLazyShowBankQuery();
  const [createBankMutation, createBankResult] = useCreateBankMutation();
  const [updateBankMutation, updateBankResult] = useUpdateBankMutation();
  const [removeBankMutation, removeBankResult] = useRemoveBankMutation();

  const getBank = async (params: object) => {
    try {
      await triggerGetBank(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const showBank = async (id: string) => {
    try {
      await triggerShowBank({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const createBank = async (payload: object) => {
    try {
      await createBankMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateBank = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateBankMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removeBank = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await removeBankMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getBank,
    getBankResult,
    showBank,
    showBankResult,
    createBank,
    createBankResult,
    updateBank,
    updateBankResult,
    removeBank,
    removeBankResult,
  };
};
