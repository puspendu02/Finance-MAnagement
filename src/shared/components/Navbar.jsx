import { useEffect, useState } from "react";
import { logout } from "../../features/auth/services/auth.service";
import useTheme from "../hooks/useTheme";
import { useNavigate } from "react-router-dom";

import "../styles/navbar.scss";

import { Sun, Moon, LogOut, Menu } from "lucide-react";

export default function Navbar({ setOpen }) {
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="navbar">
      {/* Mobile Menu */}
      <button className="menu-btn" onClick={() => setOpen(true)}>
        <Menu size={22} />
      </button>

      <div className="navbar__left">
        <h3 className="desktop-title">Finance Dashboard</h3>
        <h2 className="mobile-logo">FinanceQ</h2>
      </div>

      <div className="navbar__right">
        <div className="user">
          <span>Hello, {user?.name || "Guest"} 👋</span>
        </div>

        <button className="theme-toggle" onClick={toggleTheme}>
          <Sun className="sun" size={18} />
          <Moon className="moon" size={18} />
        </button>

        <button className="logout" onClick={handleLogout}>
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );
}