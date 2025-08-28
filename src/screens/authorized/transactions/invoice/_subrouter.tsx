import InvoicePage from "./page";
import InvoiceDetail from './page/detail';

const routes = [
  { path: "/transactions/invoices", element: InvoicePage },
  { path: "/transactions/invoices/:id", element: InvoiceDetail }
];

export default routes;
