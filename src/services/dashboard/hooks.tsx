import {
  useLazyGetOrderQuery,
  useLazyGetUserQuery,
  useLazyGetCompanyQuery,
  useLazyGetSubscribeQuery,
  useLazyGetInvoiceQuery,
} from "./api";

export const useDashboard = () => {
  const [triggerGetOrder, getOrderResult] = useLazyGetOrderQuery();
  const [triggerGetUser, getUserResult] = useLazyGetUserQuery();
  const [triggerGetCompany, getCompanyResult] = useLazyGetCompanyQuery();
  const [triggerGetSubscribe, getSubscribeResult] = useLazyGetSubscribeQuery();
  const [triggerGetInvoice, getInvoiceResult] = useLazyGetInvoiceQuery();

  const getOrder = async (params: object) => {
    try {
      await triggerGetOrder(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const getUser = async (params: object) => {
    try {
      await triggerGetUser(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const getCompany = async (params: object) => {
    try {
      await triggerGetCompany(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const getSubscribe = async (params: object) => {
    try {
      await triggerGetSubscribe(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const getInvoice = async (params: object) => {
    try {
      await triggerGetInvoice(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };


  return {
    getOrder,
    getOrderResult,
    getUser,
    getUserResult,
    getCompany,
    getCompanyResult,
    getSubscribe,
    getSubscribeResult,
    getInvoice,
    getInvoiceResult
  };
};
