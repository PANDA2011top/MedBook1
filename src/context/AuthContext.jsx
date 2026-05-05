import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("medbook_user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const register = (name, phone, password) => {
    const users = JSON.parse(localStorage.getItem("medbook_users") || "[]");
    if (users.find((u) => u.phone === phone)) return { success: false, errorKey: "errPhoneExist" };
    const newUser = { id: Date.now(), name, phone, password };
    users.push(newUser);
    localStorage.setItem("medbook_users", JSON.stringify(users));
    const { password: _, ...safe } = newUser;
    setUser(safe);
    localStorage.setItem("medbook_user", JSON.stringify(safe));
    return { success: true };
  };

  const login = (phone, password) => {
    const users = JSON.parse(localStorage.getItem("medbook_users") || "[]");
    const found = users.find((u) => u.phone === phone && u.password === password);
    if (!found) return { success: false, errorKey: "errWrongCreds" };
    const { password: _, ...safe } = found;
    setUser(safe);
    localStorage.setItem("medbook_user", JSON.stringify(safe));
    return { success: true };
  };

  const logout = () => { setUser(null); localStorage.removeItem("medbook_user"); };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }
