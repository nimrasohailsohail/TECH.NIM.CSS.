import React, { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/client.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("crep_token");
    const storedUser = localStorage.getItem("crep_user");
    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("crep_token");
        localStorage.removeItem("crep_user");
      }
    }
    setLoading(false);
  }, []);

  async function login(email, password, role) {
    const data = await api.post("/auth/login", { email, password, role });
    localStorage.setItem("crep_token", data.token);
    localStorage.setItem("crep_user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }

  async function signup(payload) {
    const data = await api.post("/auth/signup", payload);
    localStorage.setItem("crep_token", data.token);
    localStorage.setItem("crep_user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }

  function logout() {
    localStorage.removeItem("crep_token");
    localStorage.removeItem("crep_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
