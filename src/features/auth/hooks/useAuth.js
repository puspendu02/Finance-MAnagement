import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  login,
  register,
  getMe,
  logout,
} from "../services/auth.service";

export default function useAuth() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (formData) => {
    try {
      setLoading(true);
      setError("");

      const data = await login(formData);

      setUser(data.user);

      navigate("/");
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (formData) => {
    try {
      setLoading(true);
      setError("");

      const data = await register(formData);

      setUser(data.user);

      navigate("/");
    } catch (err) {
      setError(err.message || "Register failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGetMe = async () => {
    try {
      const data = await getMe();

      setUser(data.user);
    } catch (err) {
      setError(err.message || "Unable to fetch user");
    }
  };

  const handleLogout = async () => {
    await logout();

    setUser(null);

    navigate("/login");
  };

  return {
    user,
    loading,
    error,
    handleLogin,
    handleRegister,
    handleGetMe,
    handleLogout,
  };
}