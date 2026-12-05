import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

function ProtectedRoute() {
  const { currentUser } = useAuth();

  return currentUser ? <Outlet /> : <Navigate to="/signin" replace />;
}

export default ProtectedRoute;
