import { useEffect, useState, type ReactNode } from 'react';

import { UsuarioLogadoContext, type UsuarioLogado } from './authContext';

import { authService } from '../services/api';

const SESSION_STORAGE_KEY = 'salve_uma_pata_sessao';

const usuarioVazio: UsuarioLogado = {
  id: null,
  name: '',
  email: '',
  foto: '',
  role: null,
  token: null,
};

function lerSessaoInicial(): UsuarioLogado {
  try {
    const salvo = localStorage.getItem(SESSION_STORAGE_KEY);

    if (!salvo) return usuarioVazio;

    const parsed = JSON.parse(salvo) as Partial<UsuarioLogado>;

    if (!parsed.id || !parsed.name || !parsed.role || !parsed.token) {
      return usuarioVazio;
    }

    return {
      id: parsed.id,
      name: parsed.name,
      email: parsed.email || '',
      foto: parsed.foto || '',
      role: parsed.role,
      token: parsed.token,
    };
  } catch {
    return usuarioVazio;
  }
}

export function UsuarioLogadoProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuarioState] = useState<UsuarioLogado>(lerSessaoInicial);

  const [carregandoSessao, setCarregandoSessao] = useState(true);

  useEffect(() => {
    async function validarSessao() {
      const token = usuario.token;

      if (!token) {
        setCarregandoSessao(false);
        return;
      }

      try {
        const perfil = await authService.perfil(token);

        setUsuarioState((atual) => ({
          ...atual,
          id: perfil.id,
          name: perfil.nome,
          email: perfil.email,
          role: perfil.tipo,
        }));
      } catch {
        setUsuarioState(usuarioVazio);
        localStorage.removeItem(SESSION_STORAGE_KEY);
      } finally {
        setCarregandoSessao(false);
      }
    }

    validarSessao();
  }, []);

  function setUsuario(novoUsuario: UsuarioLogado) {
    setUsuarioState(novoUsuario);

    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(novoUsuario));
    } catch {
      // Ignora erro de escrita no storage
    }
  }

  function logout() {
    setUsuarioState(usuarioVazio);

    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignora erro de remoção
    }
  }

  return (
    <UsuarioLogadoContext.Provider
      value={{
        ...usuario,
        setUsuario,
        logout,
        carregandoSessao,
      }}
    >
      {children}
    </UsuarioLogadoContext.Provider>
  );
}
