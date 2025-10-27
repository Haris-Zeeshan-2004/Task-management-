import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AppContent } from "../Context/AppContext";

export default function ProtectedRoutes() {
  const { isloggedin, loading } = useContext(AppContent);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen space-x-2">
        <span className="loading loading-dots loading-xs"></span>
        <span className="loading loading-dots loading-sm"></span>
        <span className="loading loading-dots loading-md"></span>
        <span className="loading loading-dots loading-lg"></span>
        <span className="loading loading-dots loading-xl"></span>
      </div>
    );
  }

  return isloggedin ? <Outlet /> : <Navigate to="/login" replace />;
}
