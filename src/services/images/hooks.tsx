import {
  useLazyGetImageByOrderQuery,
} from "./api";

export const useImages = () => {
  const [triggerGetImageByOrder, getImageByOrderResult] = useLazyGetImageByOrderQuery();

  const getImageByOrder = async (id: string) => {
    try {
      await triggerGetImageByOrder(id).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  return {
    getImageByOrder,
    getImageByOrderResult,
  };
};
