import { configureStore, type Middleware } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import rootReducer from "./reducer";

import { authApi } from "./auth/api";
import { usersApi } from "./users/api";
import { profileApi } from "./profile/api";
import { tableApi } from "./table/api";
import { usergroupApi } from "./usergroup/api";
import { subscribeApi } from './subscribe/api';
import { areaApi } from './area/api';
import { companiesApi } from './companies/api';
import { serviceApi } from './service/api';
import { categoriesApi } from './categories/api';
import { bankApi } from './bank/api';

const persistConfig = {
  key: "root",
  storage,
  blacklist: [
    "_persist",
    "authApi",
    "usersApi",
    "profileApi",
    "tableApi",
    "usergroupApi",
  ],
  debug: true,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const apiMiddleware: Middleware[] = [
authApi.middleware,
  usersApi.middleware,
  profileApi.middleware,
  tableApi.middleware,
  usergroupApi.middleware,
  subscribeApi.middleware,
  areaApi.middleware,
  companiesApi.middleware,
  serviceApi.middleware,
  categoriesApi.middleware,
  bankApi.middleware
]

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

export { store, persistor };

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;