import {
  Routes,
  Route,
  Navigate,
  useMatch,
  useNavigate,
} from "react-router-dom";
import { Avatar, Menu, type MenuItem, Tooltip } from "../../components";
import { useSelector } from "react-redux";
import type { RootState } from "../../services/reducer";
import {
  ShieldCheck,
  UserRound,
  Users,
  Landmark,
  ChartBarDecreasing,
  MapPinHouse,
  BookOpenText,
  BookOpenCheck,
  BookA,
  BookCheck,
  Banknote,
  BanknoteArrowDown,
  BanknoteArrowUp,
  BanknoteX,
  FileSearch,
  FileCheck2,
  LayoutDashboardIcon,
  ArrowLeftRight,
  BellRing,
  DatabaseZap,
  MessageSquareMore,
} from "lucide-react";

const pages = import.meta.glob<{ default: RouteConfig[] }>(
  "./*/_subrouter.tsx",
  { eager: true }
);
const routes: RouteConfig[] = Object.values(pages).flatMap(
  (mod) => mod.default || []
);

interface RouteConfig<T = unknown> {
  path: string;
  element: React.ComponentType<T>;
}

const AuthorizedRouter = () => {
  const navigation = useNavigate();
  const UserState = useSelector((state: RootState) => state.auth?.session);

  const menuTransaction: MenuItem[] = [
    {
      label: "Requests",
      onClick: () => navigation("/requests"),
      active: !!useMatch("/requests"),
      icon: <FileSearch size={18} />,
    },
    {
      label: "Orders",
      onClick: () => navigation("/orders"),
      active: !!useMatch("/orders"),
      icon: <FileCheck2 size={18} />,
    },
    {
      label: "Invoices",
      onClick: () => navigation("/invoices"),
      active: !!useMatch("/invoices"),
      icon: <Banknote size={18} />,
    },
    {
      label: "Payment History",
      onClick: () => navigation("/payments"),
      active: !!useMatch("/payments"),
      icon: <BanknoteArrowDown size={18} />,
    },
  ];

  const menuAction: MenuItem[] = [
    {
      label: "Payable",
      onClick: () => navigation("/action/payments"),
      active: !!useMatch("/action/payments"),
      icon: <BanknoteArrowUp size={18} />,
    },
    {
      label: "Refunds",
      onClick: () => navigation("/action/refunds"),
      active: !!useMatch("/action/refunds"),
      icon: <BanknoteX size={18} />,
    },
    {
      label: "Verifications",
      onClick: () => navigation("/action/verifications"),
      active: !!useMatch("/action/verifications"),
      icon: <ShieldCheck size={18} />,
    },
    {
      label: "Waiting List",
      onClick: () => navigation("/action/waiting-list"),
      active: !!useMatch("/action/waiting-list"),
      icon: <BookCheck size={18} />,
    },
  ];

  const menuMaster: MenuItem[] = [
    {
      label: "Companies",
      onClick: () => navigation("/master/shipper"),
      active: !!useMatch("/master/shipper"),
      icon: <BookA size={18} />,
    },
    {
      label: "Services",
      onClick: () => navigation("/master/services"),
      active: !!useMatch("/master/services"),
      icon: <BookOpenCheck size={18} />,
    },
    {
      label: "Categories",
      onClick: () => navigation("/master/categories"),
      active: !!useMatch("/master/categories"),
      icon: <BookOpenText size={18} />,
    },
    {
      label: "Places",
      onClick: () => navigation("/master/places"),
      active: !!useMatch("/master/places"),
      icon: <MapPinHouse size={18} />,
    },
    {
      label: "Pricings",
      onClick: () => navigation("/master/pricings"),
      active: !!useMatch("/master/pricings"),
      icon: <ChartBarDecreasing size={18} />,
    },
    {
      label: "Banks",
      onClick: () => navigation("/master/banks"),
      active: !!useMatch("/master/banks"),
      icon: <Landmark size={18} />,
    },
    {
      label: "Users",
      onClick: () => navigation("/master/users"),
      active: !!useMatch("/master/users"),
      icon: <UserRound size={18} />,
    },
    {
      label: "Usergroups",
      onClick: () => navigation("/master/usergroups"),
      active: !!useMatch("/master/usergroups"),
      icon: <Users size={18} />,
    },
  ];

  const menuOverview: MenuItem[] = [
    {
      label: "Dashboard",
      onClick: () => navigation("/dashboard"),
      active: !!useMatch("/dashboard"),
      icon: <LayoutDashboardIcon size={20} />,
    },
    {
      label: "Transactions",
      onClick: () => navigation("/transactions"),
      active: !!useMatch("/transactions/*"),
      icon: <ArrowLeftRight size={20} />,
      children: menuTransaction,
    },
    {
      label: "Need Action",
      onClick: () => navigation("/actions"),
      active: !!useMatch("/actions/*"),
      icon: <BellRing size={20} />,
      children: menuAction,
    },
    {
      label: "Master Data",
      onClick: () => navigation("/master/users"),
      active: !!useMatch("/master/*"),
      icon: <DatabaseZap size={20} />,
      children: menuMaster,
    },
    {
      label: "Inbox",
      onClick: () => navigation("/inbox"),
      active: !!useMatch("/inbox"),
      icon: <MessageSquareMore size={20} />,
    },
  ];

  const activeParentMenu = menuOverview.find(
    (item) => item.active && item.children
  );

  return (
    <div className="flex w-full h-screen overflow-hidden">
      {/* Left sidebar */}
      <aside className="w-18 bg-secondary border-r border-white lg:flex flex-col">
        <div className="flex flex-col items-center mt-4">
          <Avatar placeholder size="sm" mask="circle">
            {UserState?.user?.username[0]}
          </Avatar>
        </div>

        {/* Menu centered vertically */}
        <div className="flex-1 flex items-center justify-center">
          <ul className="space-y-4">
            {menuOverview.map((item, idx) => (
              <li key={idx}>
                <Tooltip label={item.label} position="right" variant="neutral">
                  <button
                    onClick={item.onClick}
                    className={`flex items-center cursor-pointer text-white justify-center p-2 rounded-md w-full transition-colors
                      ${item.active ? "bg-primary text-white" : "hover:bg-primary/50"}`}
                  >
                    {item.icon}
                  </button>
                </Tooltip>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Submenu aside (only shown when active item has children) */}
      {activeParentMenu && (
        <aside className="w-64 bg-base-100 border-r border-base-300 shadow hidden lg:flex flex-col">
          <Menu
            items={activeParentMenu.children}
            className="bg-transparent w-full gap-2"
            activeClass="bg-base-200"
            size="md"
          />
        </aside>
      )}

      {/* Main content area */}
      <main className="bg-base-200 w-full flex-1">
        <Routes>
          {routes.map((r, i) => (
            <Route key={i} path={r.path} element={<r.element />} />
          ))}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default AuthorizedRouter;