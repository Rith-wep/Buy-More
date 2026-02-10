import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role && user?.role !== role) {
    // redirect to correct dashboard instead of login
    if (user?.role === "ADMIN") {
      return <Navigate to="/admin" replace />;
    }
    if (user?.role === "SELLER") {
      return <Navigate to="/seller" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
