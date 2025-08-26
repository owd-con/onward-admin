import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useLazyGetUsergroupQuery,
  useLazyShowUsergroupQuery,
  useCreateUsergroupMutation,
  useUpdateUsergroupMutation,
  useRemoveUsergroupMutation,
} from "./api";

export const useUsergroup = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetUsergroup, getUsergroupResult] = useLazyGetUsergroupQuery();
  const [triggerShowUsergroup, showUsergroupResult] = useLazyShowUsergroupQuery();
  const [createUsergroupMutation, createUsergroupResult] = useCreateUsergroupMutation();
  const [updateUsergroupMutation, updateUsergroupResult] = useUpdateUsergroupMutation();
  const [removeUsergroupMutation, removeUsergroupResult] = useRemoveUsergroupMutation();

  const getUsergroup = async (params: object) => {
    try {
      await triggerGetUsergroup(params).unwrap();
    } catch(err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      };
    }
  };

  const showUsergroup = async (id: string) => {
    try {
      await triggerShowUsergroup({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const createUsergroup = async (payload: object) => {
    try {
      await createUsergroupMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateUsergroup = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateUsergroupMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removeUsergroup = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await removeUsergroupMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getUsergroup,
    getUsergroupResult,
    showUsergroup,
    showUsergroupResult,
    createUsergroup,
    createUsergroupResult,
    updateUsergroup,
    updateUsergroupResult,
    removeUsergroup,
    removeUsergroupResult,
  };
};
