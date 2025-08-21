import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useLazyGetUserQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useRemoveUserMutation,
} from "./api";

export const useUsers = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetUser, getUserResult] = useLazyGetUserQuery();
  const [createUserMutation, createUserResult] = useCreateUserMutation();
  const [updateUserMutation, updateUserResult] = useUpdateUserMutation();
  const [removeUserMutation, removeUserResult] = useRemoveUserMutation();

  const getUser = async (params: object) => {
    try {
      await triggerGetUser(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };
  const createUser = async (payload: object) => {
    try {
      await createUserMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateUser = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateUserMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removeUser = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await removeUserMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };
  return {
    getUser,
    getUserResult,
    createUser,
    createUserResult,
    updateUser,
    updateUserResult,
    removeUser,
    removeUserResult,
  };
};
