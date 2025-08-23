import {
  useLazyGetAreaQuery,
} from "./api";

export const useArea = () => {
  const [triggerGetArea, getAreaResult] = useLazyGetAreaQuery();

  const getArea = async (params: object) => {
    try {
      await triggerGetArea(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  return {
    getArea,
    getAreaResult,
  };
};
