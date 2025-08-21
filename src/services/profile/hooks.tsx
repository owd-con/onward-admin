import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import { useLazyGetMeQuery, useUpdateMePasswordMutation, useUpdateMeMutation } from "./api";

export const useProfile = () => {
  const dispatch = useDispatch();
  const { failureWithTimeout } = useFormActions();
  const [getMe, getMeResult] = useLazyGetMeQuery();
  const [updateMePasswordMutation, updateMePasswordResult] = useUpdateMePasswordMutation();
  const updateMePassword = async (payload: any) => {
    try { await updateMePasswordMutation(payload).unwrap(); }
    catch(err) { failureWithTimeout(err); }
  };
  const [updateMeMutation, updateMeResult] = useUpdateMeMutation();
  const updateMe = async (payload: any) => {
    try { await updateMeMutation(payload).unwrap(); }
    catch(err) { failureWithTimeout(err); }
  };
  return {
    getMe, getMeResult,
    updateMePassword, updateMePasswordResult,
    updateMe, updateMeResult,
  };
};
