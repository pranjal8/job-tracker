import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "./AuthContext";

export default function RequireAuth() {
  const { user, isLoaded } = useAuth();
  const location = useLocation();

  // Clerk hasn't answered yet, so we don't know whether anyone is signed in
  if (!isLoaded) {
    return (
      <p className="muted page" role="status">
        Loading…
      </p>
    );
  }

  if (!user) {
    return <Navigate to="/signin" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
