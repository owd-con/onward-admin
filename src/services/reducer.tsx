import { combineReducers } from '@reduxjs/toolkit';
import { chatApi } from './chat/api';
import { chatReducer } from './chat/slice';

import { areaApi } from './area/api';
import { authApi } from './auth/api';
import { bankApi } from './bank/api';
import { categoriesApi } from './categories/api';
import { companiesApi } from './companies/api';
import { dashboardApi } from './dashboard/api';
import { invoicePaymentApi } from './invoice_payment/api';
import { ordersApi } from './orders/api';
import { payableApi } from './payable/api';
import { paymentApi } from './payment/api';
import { permissionApi } from './permission/api';
import { pricingApi } from './pricing/api';
import { profileApi } from './profile/api';
import { receivableApi } from './receivable/api';
import { refundApi } from './refund/api';
import { requestApi } from './request/api';
import { selectApi } from './select/api';
import { serviceApi } from './service/api';
import { subscribeApi } from './subscribe/api';
import { tableApi } from './table/api';
import { trackingApi } from './tracking/api';
import { uploaderApi } from './uploader/api';
import { usergroupApi } from './usergroup/api';
import { usersApi } from './users/api';
import { utilsReducer } from "./utils/slice";

import { authReducer } from './auth/slice';
import { formReducer } from './form/slice';
import { selectReducer } from './select/slice';
import { tableReducer } from './table/slice';
import { imagesApi } from './images/api';

// gabungkan semua API slice reducers
const apiReducers = {
  [authApi.reducerPath]: authApi.reducer,
  [usersApi.reducerPath]: usersApi.reducer,
  [profileApi.reducerPath]: profileApi.reducer,
  [tableApi.reducerPath]: tableApi.reducer,
  [imagesApi.reducerPath]: imagesApi.reducer,
  [invoicePaymentApi.reducerPath]: invoicePaymentApi.reducer,
  [receivableApi.reducerPath]: receivableApi.reducer,
  [refundApi.reducerPath]: refundApi.reducer,
  [requestApi.reducerPath]: requestApi.reducer,
  [ordersApi.reducerPath]: ordersApi.reducer,
  [payableApi.reducerPath]: payableApi.reducer,
  [paymentApi.reducerPath]: paymentApi.reducer,
  [usergroupApi.reducerPath]: usergroupApi.reducer,
  [subscribeApi.reducerPath]: subscribeApi.reducer,
  [areaApi.reducerPath]: areaApi.reducer,
  [companiesApi.reducerPath]: companiesApi.reducer,
  [chatApi.reducerPath]: chatApi.reducer,
  [serviceApi.reducerPath]: serviceApi.reducer,
  [categoriesApi.reducerPath]: categoriesApi.reducer,
  [bankApi.reducerPath]: bankApi.reducer,
  [permissionApi.reducerPath]: permissionApi.reducer,
  [selectApi.reducerPath]: selectApi.reducer,
  [trackingApi.reducerPath]: trackingApi.reducer,
  [uploaderApi.reducerPath]: uploaderApi.reducer,
  [pricingApi.reducerPath]: pricingApi.reducer,
  [dashboardApi.reducerPath]: dashboardApi.reducer
};

const sliceReducers = {
  form: formReducer,
  auth: authReducer,
  table: tableReducer,
  chat: chatReducer,
  select: selectReducer,
  utils: utilsReducer,
};

// gabungkan semua reducer
const rootReducer = combineReducers({
  ...apiReducers,
  ...sliceReducers,
});

// tipe RootState otomatis dari rootReducer
export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
