import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { dashboardPaths } from "../data/users";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(user.role)) return <Navigate to={dashboardPaths[user.role] || "/"} replace />;
  return children;
}