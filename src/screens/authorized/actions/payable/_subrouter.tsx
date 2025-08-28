import PayablePage from "./page";
import PayableDetail from './page/detail';

const routes = [
  { path: "/actions/payable", element: PayablePage },
  { path: "/actions/payable/:id", element: PayableDetail }
];

export default routes;
