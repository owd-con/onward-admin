import { configureStore, type Middleware } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { chatApi } from './chat/api';
import rootReducer from './reducer';

import { areaApi } from './area/api';
import { authApi } from './auth/api';
import { bankApi } from './bank/api';
import { categoriesApi } from './categories/api';
import { companiesApi } from './companies/api';
import { dashboardApi } from './dashboard/api';
import { ordersApi } from './orders/api';
import { imagesApi } from './images/api';
import { invoicePaymentApi } from './invoice_payment/api';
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

const persistConfig = {
  key: 'root',
  storage,
  blacklist: ['_persist', 'authApi', 'usersApi', 'profileApi', 'tableApi', 'usergroupApi', 'selectApi'],
  debug: true,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const apiMiddleware: Middleware[] = [
  authApi.middleware,
  usersApi.middleware,
  profileApi.middleware,
  tableApi.middleware,
  imagesApi.middleware,
  invoicePaymentApi.middleware,
  receivableApi.middleware,
  refundApi.middleware,
  requestApi.middleware,
  ordersApi.middleware,
  payableApi.middleware,
  paymentApi.middleware,
  usergroupApi.middleware,
  subscribeApi.middleware,
  areaApi.middleware,
  companiesApi.middleware,
  chatApi.middleware,
  serviceApi.middleware,
  categoriesApi.middleware,
  bankApi.middleware,
  permissionApi.middleware,
  selectApi.middleware,
  trackingApi.middleware,
  uploaderApi.middleware,
  pricingApi.middleware,
  dashboardApi.middleware,
];

const store = configureStore({
  reducer: persistedReducer,
  devTools: import.meta.env.DEV,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }).concat(apiMiddleware),
});

const persistor = persistStore(store);

export { persistor, store };

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
