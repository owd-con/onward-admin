import Logo from '@/assets/logo_dark.svg';
import { Avatar, Menu, type MenuItem, Tooltip } from '@/components';
import { signout } from '@/services/auth/slice';
import type { RootState } from '@/services/reducer';
import type { AppDispatch } from '@/services/store';
import { ws } from '@/services/ws/client';
import {
  ArrowLeftRight,
  Banknote,
  BanknoteArrowDown,
  BanknoteArrowUp,
  BanknoteX,
  BellRing,
  BookA,
  BookCheck,
  BookOpenCheck,
  BookOpenText,
  BookUser,
  ChartBarDecreasing,
  DatabaseZap,
  FileCheck2,
  FileSearch,
  Landmark,
  LayoutDashboardIcon,
  MapPinHouse,
  MessageSquareMore,
  Power,
  ShieldCheck,
  UserRound,
  Users,
} from 'lucide-react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Route, Routes, useMatch, useNavigate } from 'react-router-dom';
const pages = import.meta.glob<{ default: RouteConfig[] }>('./**/*_subrouter.*', { eager: true });

const routes: RouteConfig[] = Object.values(pages).flatMap((mod) => mod.default || []);

interface RouteConfig<T = unknown> {
  path: string;
  element: React.ComponentType<T>;
}

const AuthorizedRouter = () => {
  const dispatch = useDispatch<AppDispatch>();

  const navigation = useNavigate();
  const UserState = useSelector((state: RootState) => state.auth?.session);
  const counterMessage = useSelector((state: RootState) => state.chat?.counter);

  const menuTransaction: MenuItem[] = [
    {
      label: 'Requests',
      onClick: () => navigation('/transactions/requests'),
      active: !!useMatch('/transactions/requests'),
      icon: <FileSearch size={18} />,
    },
    {
      label: 'Orders',
      onClick: () => navigation('/transactions/orders'),
      active: !!useMatch('/transactions/orders'),
      icon: <FileCheck2 size={18} />,
    },
    {
      label: 'Invoices',
      onClick: () => navigation('/transactions/invoices'),
      active: !!useMatch('/transactions/invoices'),
      icon: <Banknote size={18} />,
    },
    {
      label: 'Payment History',
      onClick: () => navigation('/transactions/payments'),
      active: !!useMatch('/transactions/payments'),
      icon: <BanknoteArrowDown size={18} />,
    },
  ];

  const menuAction: MenuItem[] = [
    {
      label: 'Payable',
      onClick: () => navigation('/actions/payable'),
      active: !!useMatch('/actions/payable'),
      icon: <BanknoteArrowUp size={18} />,
    },
    {
      label: 'Refunds',
      onClick: () => navigation('/actions/refund'),
      active: !!useMatch('/actions/refund'),
      icon: <BanknoteX size={18} />,
    },
    {
      label: 'Verifications',
      onClick: () => navigation('/actions/verification'),
      active: !!useMatch('/actions/verification'),
      icon: <ShieldCheck size={18} />,
    },
  ];

  const menuDirectory: MenuItem[] = [
    {
      label: 'Carriers',
      onClick: () => navigation('/directory/carrier'),
      active: !!useMatch('/directory/carrier'),
      icon: <BookA size={18} />,
    },
    {
      label: 'Shippers',
      onClick: () => navigation('/directory/shipper'),
      active: !!useMatch('/directory/shipper'),
      icon: <BookA size={18} />,
    },
    {
      label: 'Waiting List',
      onClick: () => navigation('/directory/waiting-list'),
      active: !!useMatch('/directory/waiting-list'),
      icon: <BookCheck size={18} />,
    },
    {
      label: 'Users',
      onClick: () => navigation('/directory/user'),
      active: !!useMatch('/directory/user'),
      icon: <UserRound size={18} />,
    },
  ];

  const menuMaster: MenuItem[] = [
    {
      label: 'Services',
      onClick: () => navigation('/master/services'),
      active: !!useMatch('/master/services'),
      icon: <BookOpenCheck size={18} />,
    },
    {
      label: 'Categories',
      onClick: () => navigation('/master/categories'),
      active: !!useMatch('/master/categories'),
      icon: <BookOpenText size={18} />,
    },
    {
      label: 'Places',
      onClick: () => navigation('/master/places'),
      active: !!useMatch('/master/places'),
      icon: <MapPinHouse size={18} />,
    },

    {
      label: 'Banks',
      onClick: () => navigation('/master/banks'),
      active: !!useMatch('/master/banks'),
      icon: <Landmark size={18} />,
    },
    {
      label: 'Usergroups',
      onClick: () => navigation('/master/usergroups'),
      active: !!useMatch('/master/usergroups'),
      icon: <Users size={18} />,
    },
  ];

  const menuOverview: MenuItem[] = [
    {
      label: 'Dashboard',
      onClick: () => navigation('/dashboard'),
      active: !!useMatch('/dashboard'),
      icon: <LayoutDashboardIcon size={20} />,
    },
    {
      label: 'Transactions',
      onClick: () => navigation('/transactions/requests'),
      active: !!useMatch('/transactions/*'),
      icon: <ArrowLeftRight size={20} />,
      children: menuTransaction,
    },
    {
      label: 'Pricings',
      onClick: () => navigation('/pricings'),
      active: !!useMatch('/pricings'),
      icon: <ChartBarDecreasing size={18} />,
    },
    {
      label: 'Need Action',
      onClick: () => navigation('/actions/payable'),
      active: !!useMatch('/actions/*'),
      icon: <BellRing size={20} />,
      children: menuAction,
    },
    {
      label: 'Directory',
      onClick: () => navigation('/directory/carrier'),
      active: !!useMatch('/directory/*'),
      icon: <BookUser size={20} />,
      children: menuDirectory,
    },
    {
      label: 'Master Data',
      onClick: () => navigation('/master/services'),
      active: !!useMatch('/master/*'),
      icon: <DatabaseZap size={20} />,
      children: menuMaster,
    },
    {
      label: 'Inbox',
      onClick: () => navigation('/inbox'),
      active: !!useMatch('/inbox'),
      icon: <MessageSquareMore size={20} />,
      badge: counterMessage,
    },
    {
      label: 'Signout',
      onClick: () => dispatch(signout()),
      active: !!useMatch('/transactions/payments'),
      icon: <Power size={20} />,
    },
  ];

  const activeParentMenu = menuOverview.find((item) => item.active && item.children);

  useEffect(() => {
    if (!UserState?.access_token) return;
    ws.connect(UserState?.access_token);
  }, [UserState]);

  return (
    <div className="flex w-full h-screen overflow-hidden">
      <aside className="w-24 bg-secondary border-r border-white lg:flex flex-col">
        <div className="flex flex-col items-center mt-4">
          <div className="bg-primary shadow rounded-full p-2">
            <img src={Logo} alt="Logo" width={30} height={30} />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <ul className="space-y-4">
            {menuOverview.map((item, idx) => (
              <li key={idx} className="">
                <Tooltip label={item.label ?? ''} position="right" variant="neutral">
                  <button
                    onClick={() => item.onClick?.(item)}
                    className={`flex items-center cursor-pointer text-white justify-center p-2 rounded-md w-full transition-colors
                      ${item.active ? 'bg-primary text-white' : 'hover:bg-primary/50 '}
                      ${item?.badge || 0 > 0 ? 'avatar-offline' : ''}`}
                  >
                    {item.icon}
                  </button>
                </Tooltip>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center mb-4">
          <Avatar placeholder size="sm" mask="circle">
            {UserState?.user?.username[0]}
          </Avatar>
        </div>
      </aside>

      {/* Submenu aside (only shown when active item has children) */}
      {activeParentMenu && (
        <aside className="w-50 bg-base-100 border-r border-base-300 shadow hidden lg:flex flex-col px-2 py-4">
          <span className="text-base-content text-xs uppercase font-semibold tracking-[.6px] mb-4">{activeParentMenu?.label}</span>
          <Menu items={activeParentMenu.children ?? []} className="bg-transparent w-full gap-2" activeClass="bg-base-200" size="md" />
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
