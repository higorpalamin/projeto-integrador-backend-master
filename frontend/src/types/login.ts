import { authService } from '../services/api';
import type { Usuario } from './usuario';

export async function autenticar(
  email: string,
  senha: string,
): Promise<Usuario | null> {
  const resposta = await authService.login(email, senha);

  return {
    id: resposta.usuario.id,
    nome: resposta.usuario.nome,
    email: resposta.usuario.email,
    senha: '',
    role: resposta.usuario.tipo,
  };
}
