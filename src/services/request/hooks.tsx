import { useDispatch } from 'react-redux';
import { useFormActions } from '../form/hooks';
import {
  useCloseRequestMutation,
  useCreateRequestMutation,
  useLazyGetRequestQuery,
  useLazyShowRequestOfferQuery,
  useLazyShowRequestQuery,
  useRemoveRequestMutation,
  useReopenRequestMutation,
  useUpdateRequestMutation,
} from './api';

export const useRequest = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetRequest, getRequestResult] = useLazyGetRequestQuery();
  const [triggerShowRequest, showRequestResult] = useLazyShowRequestQuery();
  const [triggerShowRequestOffer, showRequestOfferResult] = useLazyShowRequestOfferQuery();
  const [createRequestMutation, createRequestResult] = useCreateRequestMutation();
  const [updateRequestMutation, updateRequestResult] = useUpdateRequestMutation();
  const [removeRequestMutation, removeRequestResult] = useRemoveRequestMutation();
  const [closeRequestmutation, closeRequestResult] = useCloseRequestMutation();
  const [reopenRequestMutation, reopenRequestResult] = useReopenRequestMutation();

  const getRequest = async (params: object) => {
    try {
      await triggerGetRequest(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error('error:', err);
      }
    }
  };

  const showRequest = async (id: string) => {
    try {
      await triggerShowRequest({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const showRequestOffer = async (id: string) => {
    try {
      await triggerShowRequestOffer({ id }).unwrap();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('error:', error);
      }
    }
  };

  const createRequest = async (payload: object) => {
    try {
      await createRequestMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateRequest = async ({ id, payload }: { id: string | number; payload: object }) => {
    try {
      await updateRequestMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removeRequest = async ({ id, payload }: { id: string | number; payload: object }) => {
    try {
      await removeRequestMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const closeRequest = async ({ id, payload }: { id: string | number; payload: object }) => {
    try {
      await closeRequestmutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const reopenRequest = async ({ id, payload }: { id: string | number; payload: object }) => {
    try {
      await reopenRequestMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getRequest,
    getRequestResult,
    showRequest,
    showRequestResult,
    showRequestOffer,
    showRequestOfferResult,
    createRequest,
    createRequestResult,
    updateRequest,
    updateRequestResult,
    removeRequest,
    removeRequestResult,
    closeRequest,
    closeRequestResult,
    reopenRequest,
    reopenRequestResult,
  };
};
