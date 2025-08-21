import {
  useLoginMutation,
  useLostMutation,
  useResetMutation,
  useVerifyMutation,
  useSocialMutation,
} from "./api";
import { useFormActions } from "../form/hooks";
import { useDispatch } from "react-redux";
import { signin } from "./slice";

export const useAuth = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();

  const [loginMutation, loginResult] = useLoginMutation();
  const [lostMutation, lostResult] = useLostMutation();
  const [resetMutation, resetResult] = useResetMutation();
  const [verifyMutation, verifyResult] = useVerifyMutation();
  const [socialMutation, socialResult] = useSocialMutation();

  const login = async (payload: any) => {
    try {
      const res = await loginMutation(payload).unwrap();
      if (res) {
        dispatch(signin(res?.data));
      }
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const lost = async (payload: any) => {
    try {
      await lostMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const reset = async (payload: any) => {
    try {
      await resetMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const verify = async (payload: any) => {
    try {
      await verifyMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const social = async (payload: any) => {
    try {
      await socialMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    login,
    loginResult,
    lost,
    lostResult,
    reset,
    resetResult,
    verify,
    verifyResult,
    social,
    socialResult,
  };
};
