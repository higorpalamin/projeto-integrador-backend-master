
import type { Usuario } from "../types/usuario";

export const usuarios: Usuario[] = [
  {
    id: 1,
    nome: "Administrador Geral",
    email: "admin@email.com",
    senha: "123456",
    foto: "/images/admin.png",
    role: "ADM",
  },
  {
    id: 2,
    nome: "João Silva",
    email: "user@email.com",
    senha: "123456",
    foto: "/images/usuario.png",
    role: "USUARIO",
  },
  {
    id: 3,
    nome: "ONG Patinhas Felizes",
    email: "ong@email.com",
    senha: "123456",
    foto: "/images/ong.png",
    role: "ONG",
  },
];
