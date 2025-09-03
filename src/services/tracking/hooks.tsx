import {
  useLazyGetTrackingQuery,
} from "./api";

export const useTracking = () => {

  const [triggerGetTracking, getTrackingResult] = useLazyGetTrackingQuery();

  const getTracking = async (params: object) => {
    try {
      await triggerGetTracking(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  return {
    getTracking,
    getTrackingResult,
  };
};
