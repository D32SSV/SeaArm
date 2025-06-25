import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
const ProtectedRoute = ({ children, redirectTo }) => {
  const token = useSelector((state) => state.auth.token);
  const user = useSelector((state) => state.auth.user);
  const role = user?.role;
  const permissionsArray = user?.permissions || [];
  const location = useLocation();
  let path = location.pathname.slice(1);

  const isAuthenticated = Boolean(token);

  const isPermitted = role === "admin" || permissionsArray.includes(path);
  if (!isAuthenticated) {
    return <Navigate to={"/"} replace />;
  } else if (isAuthenticated && redirectTo) {
    return <Navigate to={"/dashboard"} replace />;
  } else if (!isPermitted) {
    return <Navigate to={"/noAccess"} />;
  }
  return children;
};

export default ProtectedRoute;
