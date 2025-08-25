import CarrierPage from "./page";
import CarrierDetail from "./page/detail";

const routes = [
  { path: "/directory/carrier", element: CarrierPage },
  { path: "/directory/carrier/:id", element: CarrierDetail },
];

export default routes;
