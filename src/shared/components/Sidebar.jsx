import { NavLink } from "react-router-dom";
import {
  X,
  LayoutDashboard,
  Receipt,
  BarChart3,
  Wallet,
  Tags,
  Settings,
} from "lucide-react";

import "../styles/sidebar.scss";

export default function Sidebar({ open, setOpen }) {
  const menus = [
    {
      title: "Dashboard",
      path: "/",
      icon: <LayoutDashboard size={18} />,
    },
    {
      title: "Transactions",
      path: "/transactions",
      icon: <Receipt size={18} />,
    },
    {
      title: "Budgets",
      path: "/budgets",
      icon: <Wallet size={18} />,
    },
    {
      title: "Categories",
      path: "/categories",
      icon: <Tags size={18} />,
    },
    {
      title: "Insights",
      path: "/insights",
      icon: <BarChart3 size={18} />,
    },
    {
      title: "Settings",
      path: "/settings",
      icon: <Settings size={18} />,
    },
  ];

  return (
    <>
      {open && (
        <div
          className="sidebar-overlay"
          onClick={() => setOpen(false)}
        />
      )}

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar__top">
          <h2 className="logo">FinanceQ</h2>

          <button
            className="close-btn"
            onClick={() => setOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav>
          {menus.map((menu) => (
            <NavLink
              key={menu.path}
              to={menu.path}
              end={menu.path === "/"}
              className="link"
              onClick={() => setOpen(false)}
            >
              {menu.icon}
              <span>{menu.title}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}