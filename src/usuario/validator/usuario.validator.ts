import { BadRequestException, ConflictException } from '@nestjs/common';
import { criaUsuarioDTO } from '../dto/criaUsuario.dto.js';
import { Usuario } from '../usuario.entity.js';

export class UsuarioValidator {
  static validar(dadosUsuario: criaUsuarioDTO, usuarios: Usuario[]) {
    // Validar senhas
    if (dadosUsuario.senha !== dadosUsuario.confirmarSenha) {
      throw new BadRequestException('As senhas não coincidem!');
    }

    // Validar CPF
    if (!/^\d{11}$/.test(dadosUsuario.cpf)) {
      throw new BadRequestException('CPF deve conter exatamente 11 números!');
    }

    // Verificar CPF duplicado
    if (usuarios.some((usuario) => usuario.cpf === dadosUsuario.cpf)) {
      throw new ConflictException('Este CPF já está cadastrado!');
    }

    // Verificar e-mail duplicado
    if (usuarios.some((usuario) => usuario.email === dadosUsuario.email)) {
      throw new ConflictException('Este e-mail já está cadastrado!');
    }

    // Validar telefone
    if (!/^\d{11}$/.test(dadosUsuario.telefone)) {
      throw new BadRequestException('Telefone deve conter DDD + número!');
    }
  }
}
