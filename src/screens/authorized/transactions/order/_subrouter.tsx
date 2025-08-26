import OrderPage from "./page";
import OrderDetail from './page/detail';

const routes = [
  { path: "/transactions/orders", element: OrderPage },
  { path: "/transactions/orders/:id", element: OrderDetail }
];

export default routes;
