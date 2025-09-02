import { pathnames } from "@/constants/pathnames.constants";
import Cookies from "js-cookie";
import { Navigate, Outlet } from "react-router";

export default function ProtectedRoute({
  redirectTo = pathnames.auth.signIn,
  children,
}) {
  const accessToken = Cookies.get("accessToken"); // Get the access token from cookies

  // If no accessToken, redirect to the home page
  if (!accessToken) {
    return <Navigate to={redirectTo} />;
  }

  // If accessToken exists, allow access to the protected route
  return children ? children : <Outlet />;
}
