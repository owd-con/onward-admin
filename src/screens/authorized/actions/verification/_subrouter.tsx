import VerificationPage from "./page";
import VerificationDetail from "./page/detail";

const routes = [
  { path: "/actions/verification", element: VerificationPage },
  { path: "/actions/verification/:id", element: VerificationDetail },
];

export default routes;
