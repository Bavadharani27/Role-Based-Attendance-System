import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, role }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (role && user?.role !== role) {
    if (user?.role === "student") {
      return <Navigate to="/student" replace />;
    }

    if (user?.role === "teacher") {
      return <Navigate to="/teacher" replace />;
    }

    if (user?.role === "hm") {
      return <Navigate to="/hm" replace />;
    }

    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;