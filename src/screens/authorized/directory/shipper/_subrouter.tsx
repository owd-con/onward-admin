import ShipperPage from "./page";
import ShipperDetail from "./page/detail";

const routes = [
  { path: "/directory/shipper", element: ShipperPage },
  { path: "/directory/shipper/:id", element: ShipperDetail },
];

export default routes;
