import { Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "../../components";

interface RouteConfig<T = unknown> {
  path: string;
  element: React.ComponentType<T>;
}

const pages = import.meta.glob<{ default: RouteConfig[] }>(
  "./*/_subrouter.tsx",
  { eager: true }
);
const routes: RouteConfig[] = Object.values(pages).flatMap(
  (mod) => mod.default || []
);

const UnauthorizedRouter = () => {
  return (
    <>
      <Navbar>
        <div className="mx-auto flex lg:w-6xl w-full">
          <Navbar.Brand>
            <img src="/logogram.png" alt="onward" className="h-12" />
          </Navbar.Brand>
        </div>
      </Navbar>

      <Routes>
        {routes.map((r, i) => (
          <Route key={i} path={r.path} element={<r.element />} />
        ))}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
};

export default UnauthorizedRouter;
