// import { Navigate, Outlet } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const ProtectedRoute = ({ allowedRoles }) => {
//   const { auth } = useAuth();

//   // Not logged in
//   if (!auth.isAuthenticated) {
//     return <Navigate to="/" replace />;
//   }

//   // Role check
//   if (allowedRoles && !allowedRoles.includes(auth.role)) {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   return <Outlet />;
// };

// export default ProtectedRoute;



import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ allowedRoles }) => {
  const { auth, loading } = useAuth();

  // ⏳ WAIT until auth is restored from localStorage
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // ❌ Not logged in
  if (!auth.isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // ❌ Role not allowed
  if (allowedRoles && !allowedRoles.includes(auth.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // ✅ Allowed
  return <Outlet />;
};

export default ProtectedRoute;
