import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import { useLazyGetJonsQuery } from "./api";

export const useJons = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetJons, getJonsResult] = useLazyGetJonsQuery();

  const getJons = async (params: object) => {
    try {
      await triggerGetJons(params).unwrap();
    } catch(err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      };
    }
  };
  return {
    getJons, getJonsResult,
  };
};
