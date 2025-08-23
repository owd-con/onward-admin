import {
  Routes,
  Route,
  Navigate,
  useMatch,
  useNavigate,
} from "react-router-dom";
import { Avatar, Menu, type MenuItem } from "../../components";
import { useSelector } from "react-redux";
import type { RootState } from "../../services/reducer";
import ChatSection from "./chat/components/chat";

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

  const menuItems: MenuItem[] = [

    {
      label: "Dashboard",
      onClick: () => navigation("/dashboard"),
      active: !!useMatch("/dashboard"),
    },
    {
      label: "Users",
      onClick: () => navigation("/users"),
      active: !!useMatch("/users"),
    },
    {
      label: "Waiting List",
      onClick: () => navigation("/waiting-list"),
      active: !!useMatch("/waiting-list")
    },
    {
      label: "Carrier",
      onClick: () => navigation("/carrier"),
      active: !!useMatch("/carrier")
    },
    {
      label: "Shipper",
      onClick: () => navigation("/shipper"),
      active: !!useMatch("/shipper")
    },
];

  return (
    <div className="flex w-full h-screen overflow-hidden">
      <aside className="w-64 border-r border-base-200 shadow hidden lg:flex flex-col">
        <div className="flex-1 p-4 ">
          <div className="flex gap-2 mb-4 place-items-center">
            <Avatar placeholder size="xs" mask="circle">
              {UserState?.user?.username[0]}
            </Avatar>
            <span className="text-sm ">{UserState?.user?.username}</span>
          </div>
          <span className="text-base-content text-[10px] leading-[1.2] uppercase font-semibold tracking-[.6px]">
            overview
          </span>
          <Menu
            items={menuItems}
            className="bg-transparent w-full gap-1"
            activeClass="bg-base-200"
          />
        </div>

        <div className="p-4">
          <ChatSection />
        </div>
      </aside>
      <main className="bg-base-200 w-full flex-1 ">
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
