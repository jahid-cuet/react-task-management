import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function PublicRoute({ children }) {
  const { currentUser, role, loading } = useAuth();

  if (loading) return null; // Wait until auth is ready

  if (currentUser) {
    return <Navigate to={role === "admin" ? "/admin-dashboard" : "/user-dashboard"} replace />;
  }

  return children;
}
