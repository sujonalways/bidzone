import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

function PublicRoute() {
  const { currentUser } = useAuth();

  return currentUser ? <Navigate to="/" replace /> : <Outlet />;
}

export default PublicRoute;
