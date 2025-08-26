import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useLazyGetPermissionQuery,
} from "./api";

export const usePermission = () => {
  const dispatch = useDispatch();

  const [triggerGetPermssion, getPermissionResult] = useLazyGetPermissionQuery();

  const getPermission = async (params: object) => {
    try {
      await triggerGetPermssion(params).unwrap();
    } catch(err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      };
    }
  };

  return {
    getPermission,
    getPermissionResult,
  };
};
