import { useContext } from "react";
import { Navigate } from "react-router-dom";
import Dashboard from "../components/dashboard";
import { UsuarioLogadoContext } from "../contexts/authContext";

function Usuario() {
  const context = useContext(UsuarioLogadoContext);

  if (!context?.name?.trim() || !context.role) {
    return <Navigate to="/" replace />;
  }

  return <Dashboard />;
}

export default Usuario;
