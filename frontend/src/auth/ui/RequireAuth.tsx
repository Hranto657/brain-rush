import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./useAuth";

export const RequireAuth = () => {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading" || status === "idle") {
    return (
      <div className="screen start-screen">
        <div className="screen__content">
          <p className="screen__subtitle">Загрузка...</p>
        </div>
      </div>
    );
  }

  if (status === "unauthenticated" || status === "error") {
    const from = `${location.pathname}${location.search || ""}`;
    return <Navigate to="/" replace state={{ from }} />;
  }

  return <Outlet />;
};
