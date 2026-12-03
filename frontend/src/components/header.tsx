import { useNavigate } from "react-router-dom";
import "../styles/components/header.css";
import { useContext } from "react";
import { UsuarioLogadoContext } from "../contexts/authContext";
import MenuProfile from "./menu-profile";

function Header() {
  const navigate = useNavigate();
  const context = useContext(UsuarioLogadoContext);

  const usuarioLogado = Boolean(context?.name?.trim());

  return (
    <div className="div-container">
      <button
        type="button"
        onClick={() => navigate("/")}
        className="button-home"
      >
        <img
          src="/logo-escrito.png"
          alt="Salve uma Pata"
          width={110}
          height={50}
        />
      </button>

      {usuarioLogado ? (
        <MenuProfile
          nome={context?.name}
          email={context?.email}
          foto={context?.foto}
        />
      ) : (
        <button
          type="button"
          className="button-action"
          onClick={() => navigate("/login")}
        >
          Login ou Cadastro
        </button>
      )}
    </div>
  );
}

export default Header;
