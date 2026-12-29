import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "./AuthContext";

// A layout route with no UI of its own: signed in -> render the child route,
// signed out -> go to /signin and remember where the visitor was heading.
export default function RequireAuth() {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/signin" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}
