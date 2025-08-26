import RequestPage from "./page";
import RequestDetail from './page/detail';

const routes = [
  { path: "/transactions/requests", element: RequestPage },
  { path: "/transactions/requests/:id", element: RequestDetail }
];

export default routes;
