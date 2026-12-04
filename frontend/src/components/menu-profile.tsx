import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  UserRound,
  Heart,
  Settings,
  LogOut,
  ChevronUp,
  PawPrint,
  Building2,
  UsersRound,
  ClipboardList,
} from "lucide-react";

import "../styles/components/menu-profile.css";
import { UsuarioLogadoContext } from "../contexts/authContext";

const AVATAR_FALLBACK = "/logo-icone.png";

interface MenuProfileProps {
  nome?: string;
  email?: string;
  foto?: string;
}

function MenuProfile({ nome = "", email = "", foto = "" }: MenuProfileProps) {
  const [openMenu, setOpenMenu] = useState(false);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const navigate = useNavigate();
  const context = useContext(UsuarioLogadoContext);

  const opcoes = [
    {
      titulo: "Painel Dashboard",
      icone: UserRound,
      dashboardItem: "Painel Dashboard",
      roles: ["ADM"],
    },
    {
      titulo: "Minhas Adoções",
      icone: Heart,
      dashboardItem: "Minhas adoções",
      roles: ["USUARIO"],
    },
    {
      titulo: "Meus Animais",
      icone: PawPrint,
      dashboardItem: "Meus animais",
      roles: ["ONG"],
    },
    {
      titulo: "Solicitações",
      icone: ClipboardList,
      dashboardItem: "Solicitações",
      roles: ["ONG"],
    },
    {
      titulo: "Adoções",
      icone: Heart,
      dashboardItem: "Adoções",
      roles: ["ONG"],
    },
    {
      titulo: "Gerenciar Animais",
      icone: PawPrint,
      dashboardItem: "Gerenciar Animais",
      roles: ["ADM"],
    },
    {
      titulo: "Gerenciar ONGs",
      icone: Building2,
      dashboardItem: "Gerenciar ONGs",
      roles: ["ADM"],
    },
    {
      titulo: "Gerenciar Usuários",
      icone: UsersRound,
      dashboardItem: "Gerenciar Usuários",
      roles: ["ADM"],
    },
    {
      titulo: "Configurações",
      icone: Settings,
      dashboardItem: "Configurações",
      roles: ["ADM", "USUARIO", "ONG"],
    },
  ].filter((opcao) => opcao.roles.includes(context?.role || ""));

  function navegar(dashboardItem: string) {
    setOpenMenu(false);

    navigate("/usuario", {
      state: {
        activeItem: dashboardItem,
      },
    });
  }

  function sairDaConta() {
    setOpenMenu(false);
    context?.logout();
    navigate("/");
  }

  const fotoExibida = foto && foto !== failedSrc ? foto : AVATAR_FALLBACK;

  return (
    <div className="menu-profile">
      <button
        type="button"
        className="menu-profile-trigger"
        onClick={() => setOpenMenu(!openMenu)}
        aria-expanded={openMenu}
        aria-haspopup="true"
      >
        <span className="profile-avatar-wrapper">
          <img
            className="profile-avatar"
            src={fotoExibida}
            alt={`Foto de ${nome}`}
            onError={() => setFailedSrc(fotoExibida)}
          />
          <span className="profile-online" />
        </span>

        <span className="profile-trigger-info">
          <strong>{nome}</strong>
          <span>
            {context?.role === "ADM" && "Administrador"}
            {context?.role === "USUARIO" && "Adotante"}
            {context?.role === "ONG" && "Organização"}
          </span>
        </span>

        <ChevronUp
          className={`profile-chevron ${openMenu ? "is-open" : ""}`}
          size={17}
        />
      </button>

      {openMenu && (
        <div className="menu-profile-dropdown">
          <div className="menu-profile-header">
            <img
              className="profile-avatar profile-avatar-large"
              src={fotoExibida}
              alt=""
              onError={() => setFailedSrc(fotoExibida)}
            />

            <div className="profile-header-info">
              <strong>{context?.name || nome}</strong>
              <span>{context?.email || email}</span>

              <span>
                {context?.role === "ADM" && "Administrador"}
                {context?.role === "USUARIO" && "Adotante"}
                {context?.role === "ONG" && "Organização"}
              </span>
            </div>
          </div>

          <nav className="menu-profile-options">
            {opcoes.map((opcao) => {
              const Icone = opcao.icone;

              return (
                <button
                  type="button"
                  className="menu-profile-option"
                  key={opcao.titulo}
                  onClick={() => navegar(opcao.dashboardItem)}
                >
                  <span className="menu-option-icon">
                    <Icone size={17} />
                  </span>

                  <span className="menu-option-content">
                    <strong>{opcao.titulo}</strong>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="menu-profile-footer">
            <button
              type="button"
              className="menu-profile-logout"
              onClick={sairDaConta}
            >
              <span className="logout-icon">
                <LogOut size={17} />
              </span>

              <strong>Sair da conta</strong>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MenuProfile;
