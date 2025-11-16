import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function UserRoute({ children }) {
  const { currentUser, role, loading } = useAuth();

  if (loading) return null;

  if (!currentUser) return <Navigate to="/login" replace />;
  if (role !== "user") return <Navigate to="/admin-dashboard" replace />;

  return children;
}
