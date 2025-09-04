import { Navigate, useLocation } from "react-router-dom";
import { isAuthed } from "../utils/auth";
import { ReactNode } from "react";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const loc = useLocation();
  if (!isAuthed()) {
    return <Navigate to="/login" state={{ from: loc }} replace />;
  }
  return <>{children}</>;
}
