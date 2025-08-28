import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useLazyGetPricingQuery,
  useLazyShowPricingQuery,
  useCreatePricingMutation,
  useUpdatePricingMutation,
  useRemovePricingMutation,
} from "./api";

export const usePricing = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetPricing, getPricingResult] = useLazyGetPricingQuery();
  const [triggerShowPricing, showPricingResult] = useLazyShowPricingQuery();
  const [createPricingMutation, createPricingResult] = useCreatePricingMutation();
  const [updatePricingMutation, updatePricingResult] = useUpdatePricingMutation();
  const [removePricingMutation, removePricingResult] = useRemovePricingMutation();

  const getPricing = async (params: object) => {
    try {
      await triggerGetPricing(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const showPricing = async (id: string) => {
    try {
      await triggerShowPricing({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const createPricing = async (payload: object) => {
    try {
      await createPricingMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updatePricing = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updatePricingMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removePricing = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await removePricingMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getPricing,
    getPricingResult,
    showPricing,
    showPricingResult,
    createPricing,
    createPricingResult,
    updatePricing,
    updatePricingResult,
    removePricing,
    removePricingResult,
  };
};
