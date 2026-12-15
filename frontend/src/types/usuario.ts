export type Role = "ADM" | "USUARIO" | "ONG";

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  senha: string;
  foto?: string;
  role: Role;
  telefone?: string;
  cpf?: string;
  dataNascimento?: string;
  razaoSocial?: string;
  cnpj?: string;
  cidade?: string;
}
