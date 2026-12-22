// TEMPAT MELKAKUKAN PERLINDUNGNA ROUTER DARI MANIPULASI
import { Navigate, Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "./AuthContext";

interface ProtectedRouteProps {
  allowedRoles?: string[];
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, loading, role, setLoading } = useAuth();

  console.count("ProtectedRoute di-render");

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      console.warn(
        "Loading autentikasi timeout setelah 5 detik, memaksa berhenti...",
      );
      // Panggil setLoading(false) dari context jika ingin memaksa stop loading
      if (typeof setLoading === "function") {
        setLoading(false);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [loading, setLoading]);

  if (loading) {
    return (
      <p className="text-loading">
        Memeriksa Authentikasi di procted router...
      </p>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={"/login"} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
