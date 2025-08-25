import { combineReducers } from "@reduxjs/toolkit";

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

import { authReducer } from "./auth/slice";
import { formReducer } from "./form/slice";
import { tableReducer } from "./table/slice";

// gabungkan semua API slice reducers
const apiReducers = {
[authApi.reducerPath]: authApi.reducer,
  [usersApi.reducerPath]: usersApi.reducer,
  [profileApi.reducerPath]: profileApi.reducer,
  [tableApi.reducerPath]: tableApi.reducer,
  [usergroupApi.reducerPath]: usergroupApi.reducer,
  [subscribeApi.reducerPath]: subscribeApi.reducer,
  [areaApi.reducerPath]: areaApi.reducer,
  [companiesApi.reducerPath]: companiesApi.reducer,
  [serviceApi.reducerPath]: serviceApi.reducer,
  [categoriesApi.reducerPath]: categoriesApi.reducer,
  [bankApi.reducerPath]: bankApi.reducer,
};

const sliceReducers = {
  form: formReducer,
  auth: authReducer,
  table: tableReducer,
};

// gabungkan semua reducer
const rootReducer = combineReducers({
  ...apiReducers,
  ...sliceReducers,
});

// tipe RootState otomatis dari rootReducer
export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
