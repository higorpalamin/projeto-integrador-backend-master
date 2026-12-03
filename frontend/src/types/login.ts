import { authService } from "../services/api";
import type { Usuario } from "./usuario";

export function autenticar(email: string, senha: string): Usuario | null {
  return authService.login(email, senha);
}
