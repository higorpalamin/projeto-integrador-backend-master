import { createContext } from 'react';
import type { Role } from '../types/usuario.js';

export interface UsuarioLogado {
  id: string | null;
  name: string;
  email: string;
  foto: string;
  role: Role | null;
  token: string | null;
}

export interface AuthContextType extends UsuarioLogado {
  setUsuario: (usuario: UsuarioLogado) => void;
  logout: () => void;
  carregandoSessao: boolean;
}

export const UsuarioLogadoContext = createContext<AuthContextType | null>(null);
