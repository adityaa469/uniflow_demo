import { createContext, useContext, useMemo, useState } from "react";
import { demoUsers, dashboardPaths } from "../data/users";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("uni_user")) || null; }
    catch { return null; }
  });

  function login(email, password) {
    const found = demoUsers.find(
      (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password
    );
    if (!found) return { success: false, message: "Email or password is incorrect." };
    const safeUser = { id: found.id, name: found.name, email: found.email, role: found.role, department: found.department, semester: found.semester };
    localStorage.setItem("uni_user", JSON.stringify(safeUser));
    setUser(safeUser);
    return { success: true, path: dashboardPaths[found.role] };
  }

  function logout() {
    localStorage.removeItem("uni_user");
    setUser(null);
  }

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}