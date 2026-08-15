import { Navigate } from "react-router-dom";

function ProtectedRoutes({ children }) {
  const isAuthenticated = localStorage.getItem("isAuthenticated");

  console.log("Authentication:", isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoutes;