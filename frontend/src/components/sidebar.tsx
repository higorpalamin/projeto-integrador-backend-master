import {
  LayoutDashboard,
  PawPrint,
  Building2,
  FileText,
  Settings,
  UsersRound,
  Heart,
  ClipboardList,
  Search,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useContext } from "react";
import { UsuarioLogadoContext } from "../contexts/authContext";

import "../styles/components/sidebar.css";

const menusPorRole = {
  ADM: [
    { label: "Painel Dashboard", icon: LayoutDashboard },
    { label: "Gerenciar Animais", icon: PawPrint },
    { label: "Gerenciar ONGs", icon: Building2 },
    { label: "Gerenciar Usuários", icon: UsersRound },
    { label: "Relatórios", icon: FileText },
    { label: "Configurações", icon: Settings },
  ],

  ONG: [
    { label: "Painel Dashboard", icon: LayoutDashboard },
    { label: "Meus animais", icon: PawPrint },
    { label: "Solicitações", icon: ClipboardList },
    { label: "Adoções", icon: Heart },
    { label: "Configurações", icon: Settings },
  ],

  USUARIO: [
    { label: "Painel Dashboard", icon: LayoutDashboard },
    { label: "Minhas adoções", icon: ClipboardList },
    { label: "Configurações", icon: Settings },
    { label: "Encontrar animais", icon: Search },
  ],
};

type SidebarProps = {
  activeItem?: string;
  onNavigate?: (item: string) => void;
};

export default function Sidebar({
  activeItem = "Dashboard",
  onNavigate,
}: SidebarProps) {
  const context = useContext(UsuarioLogadoContext);
  const navigate = useNavigate();

  const role = context?.role;

  if (!role || !(role in menusPorRole)) {
    return null;
  }

  const menuItems = menusPorRole[role as keyof typeof menusPorRole];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav" aria-label="Menu principal">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.label;

          return (
            <button
              key={item.label}
              type="button"
              className={`sidebar-link ${isActive ? "active" : ""}`}
              onClick={() => {
                if (item.label === "Encontrar animais") {
                  navigate("/");
                  return;
                }

                onNavigate?.(item.label);
              }}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={22} strokeWidth={2.5} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
