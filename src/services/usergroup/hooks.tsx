import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import { useLazyGetUsergroupQuery } from "./api";

export const useUsergroup = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetUsergroup, getUsergroupResult] = useLazyGetUsergroupQuery();

  const getUsergroup = async (params: object) => {
    try {
      await triggerGetUsergroup(params).unwrap();
    } catch(err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      };
    }
  };
  return {
    getUsergroup, getUsergroupResult,
  };
};
