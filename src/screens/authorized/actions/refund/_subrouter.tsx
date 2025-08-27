import RefundPage from "./page";
import RefundDetail from './page/detail';

const routes = [
  { path: "/actions/refund", element: RefundPage },
  { path: "/actions/refund/:id", element: RefundDetail }
];

export default routes;
