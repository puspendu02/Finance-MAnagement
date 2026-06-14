// src/features/auth/services/auth.service.js

const mockUser = {
  id: 1,
  name: "Puspendu Bar",
  email: "puspendu@example.com",
  role: "user",
};

export const register = async (data) => {
  const user = {
    ...mockUser,
    name: data.name,
    email: data.email,
  };

  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("token", "mock-token");

  return {
    success: true,
    token: "mock-token",
    user,
  };
};

export const login = async (data) => {
  const user = {
    ...mockUser,
    email: data.email,
  };

  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("token", "mock-token");

  return {
    success: true,
    token: "mock-token",
    user,
  };
};

export const getMe = async () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return {
    success: true,
    user,
  };
};

export const logout = async () => {
  localStorage.removeItem("user");
  localStorage.removeItem("token");

  return {
    success: true,
  };
};