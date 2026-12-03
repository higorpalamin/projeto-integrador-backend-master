import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { v4 as uuid } from 'uuid';
import { Usuario } from './usuario.entity.js';
import { alteraUsuarioDTO } from './dto/alteraUsuario.dto.js';
import { criaUsuarioDTO } from './dto/criaUsuario.dto.js';

@Injectable()
export class usuarioService {
  constructor(
    @Inject('USUARIO_REPOSITORY')
    private usuarioRepository: Repository<Usuario>,
  ) {}

  // CADASTRAR USUARIO

  async cadastrarUsuario(dadosUsuario: criaUsuarioDTO): Promise<string> {
    const email = dadosUsuario.email.trim().toLowerCase();

    // Verifica se as senhas são iguais
    if (dadosUsuario.senha !== dadosUsuario.confirmarSenha) {
      throw new BadRequestException('As senhas não coincidem.');
    }

    // Verifica se o e-mail já está cadastrado na tabela usuario
    const usuarioExistente = await this.usuarioRepository.findOne({
      where: { email },
    });

    if (usuarioExistente) {
      throw new ConflictException('Este e-mail já está cadastrado.');
    }

    const cpfExistente = await this.usuarioRepository.findOne({
      where: { cpf: dadosUsuario.cpf },
    });

    if (cpfExistente) {
      throw new ConflictException('Este CPF já está cadastrado.');
    }

    const telefoneExistente = await this.usuarioRepository.findOne({
      where: { telefone: dadosUsuario.telefone },
    });

    if (telefoneExistente) {
      throw new ConflictException('Este telefone já está cadastrado.');
    }

    const usuario = new Usuario();

    usuario.id = uuid();
    usuario.nome = dadosUsuario.nome.trim();
    usuario.email = email;
    usuario.criarSenha(dadosUsuario.senha);
    usuario.cpf = dadosUsuario.cpf;
    usuario.dataNascimento = new Date(dadosUsuario.dataNascimento);
    usuario.telefone = dadosUsuario.telefone;
    usuario.isUsuario = true;
    usuario.dataCriacao = new Date();

    try {
      await this.usuarioRepository.save(usuario);
      return usuario.id;
    } catch (error) {
      const erroBanco = error as { code?: string };

      if (erroBanco.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('Já existe um cadastro com esses dados.');
      }

      throw new InternalServerErrorException('Erro ao inserir usuário.');
    }
  }

  // RETORNAR TODOS OS USUARIOS
  async retornarTodosUsuarios(): Promise<Usuario[]> {
    return this.usuarioRepository.find();
  }

  // RETORNAR USUARIO POR ID
  async retornarUsuarioPorID(id: string): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
    });

    if (!usuario) {
      throw new BadRequestException('Usuário não localizado');
    }

    return usuario;
  }

  // ALTERAR USUARIO
  async alterarUsuarioPorId(id: string, dadosAlterados: alteraUsuarioDTO) {
    const usuario = await this.retornarUsuarioPorID(id);

    for (const [chave, valor] of Object.entries(dadosAlterados)) {
      if (chave === 'id' || valor === undefined) {
        continue;
      }

      if (chave === 'senha') {
        await usuario.trocaSenha(valor as string);
        continue;
      }

      (usuario as any)[chave] = valor;
    }

    await this.usuarioRepository.save(usuario);

    return {
      data: usuario.id,
      message: 'Usuário atualizado com sucesso',
    };
  }

  // EXCLUIR USUARIO
  async apagaUsuarioPorId(id: string) {
    const usuario = await this.retornarUsuarioPorID(id);

    try {
      await this.usuarioRepository.remove(usuario);

      return {
        data: usuario.id,
        message: 'Usuário excluído com sucesso',
      };
    } catch (error) {
      throw new InternalServerErrorException('Erro ao excluir o usuário');
    }
  }

  // BUSCAR USUARIO POR EMAIL
  async buscaEmail(email: string) {
    const usuario = await this.usuarioRepository.findOne({
      where: { email },
    });

    if (!usuario) {
      throw new BadRequestException('Usuário não localizado!');
    }

    return usuario;
  }

  // VALIDAR LOGIN E RETORNAR USUARIO + ADOÇÕES

  async validaLogin(email: string, senha: string) {
    const usuario = await this.usuarioRepository.findOne({
      where: { email },

      relations: {
        adocoes: {
          pet: true,
          ong: true,
        },
      },
    });

    if (!usuario || !usuario.login(senha)) {
      return null;
    }

    // Remove informações confidenciais
    const { senha: senhaUsuario, confirmarSenha, ...dadosUsuario } = usuario;

    return dadosUsuario;
  }
}
