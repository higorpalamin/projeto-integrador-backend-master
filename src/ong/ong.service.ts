import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
  Inject,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { v4 as uuid } from 'uuid';
import { Ong } from './ong.entity.js';
import { criaOngDTO } from './dto/criaOng.dto.js';
import { alteraOngDTO } from './dto/alteraOng.dto.js';
import { alteraSenhaOngDTO } from './dto/alteraSenhaOng.dto.js';
import { Usuario } from '../usuario/usuario.entity.js';
import { atualizaPerfilOngDTO } from './dto/atualizaPerfilOng.dto.js';

@Injectable()
export class ongService {
  constructor(
    @Inject('ONG_REPOSITORY')
    private ongRepository: Repository<Ong>,

    @Inject('USUARIO_REPOSITORY')
    private usuarioRepository: Repository<Usuario>,
  ) {}

  // Cadastrar ONG
  async cadastrarOng(dadosOng: criaOngDTO) {
    const email = dadosOng.email.trim().toLowerCase();

    // Verifica se o e-mail já está cadastrado em uma ONG
    const ongExistente = await this.ongRepository.findOne({
      where: [{ email }, { cnpj: dadosOng.cnpj }],
    });

    if (ongExistente) {
      if (ongExistente.cnpj === dadosOng.cnpj) {
        throw new ConflictException('Este CNPJ já está cadastrado.');
      }

      if (ongExistente.email === email) {
        throw new ConflictException('Este e-mail já está cadastrado.');
      }
    }

    // Verifica se o e-mail já está cadastrado em um usuário
    const usuarioExistente = await this.usuarioRepository.findOne({
      where: { email },
    });

    if (usuarioExistente) {
      throw new ConflictException('Este e-mail já está cadastrado.');
    }

    // Verifica se a razão social já está cadastrada
    const razaoSocialExistente = await this.ongRepository.findOne({
      where: { razaoSocial: dadosOng.razaoSocial },
    });

    if (razaoSocialExistente) {
      throw new ConflictException('Esta razão social já está cadastrada.');
    }

    // Verifica se o telefone já está cadastrado
    if (dadosOng.telefone) {
      const telefoneExistente = await this.ongRepository.findOne({
        where: { telefone: dadosOng.telefone },
      });

      if (telefoneExistente) {
        throw new ConflictException('Este telefone já está cadastrado.');
      }
    }

    // Verifica se as senhas são iguais
    if (dadosOng.senha !== dadosOng.confirmarSenha) {
      throw new BadRequestException('As senhas não coincidem.');
    }

    const ong = new Ong();

    ong.id = uuid();
    ong.nome = dadosOng.nome;
    ong.razaoSocial = dadosOng.razaoSocial;
    ong.cnpj = dadosOng.cnpj;
    ong.email = email;
    ong.criarSenha(dadosOng.senha);
    ong.telefone = dadosOng.telefone ?? '';
    ong.cidade = dadosOng.cidade ?? '';
    ong.endereco = dadosOng.endereco ?? '';
    ong.isOng = true;
    ong.dataCriacao = new Date();

    const ongSalva = await this.ongRepository.save(ong);

    return ong.id;
  }

  // Listar todas as ONGs
  async retornarTodasOngs() {
    const ongs = await this.ongRepository.find({
      order: {
        dataCriacao: 'DESC',
      },
    });

    return ongs.map((ong) => this.removerSenha(ong));
  }

  // Buscar ONG por ID
  async retornarOngPorID(id: string) {
    const ong = await this.ongRepository.findOne({
      where: { id },
      relations: {
        pets: true,
        adocoes: true,
      },
    });

    if (!ong) {
      throw new NotFoundException('ONG não encontrada.');
    }

    return this.removerSenha(ong);
  }

  // Alterar dados da ONG
  async alterarOngPorId(id: string, dadosAlterados: alteraOngDTO) {
    const ong = await this.ongRepository.findOne({
      where: { id },
    });

    if (!ong) {
      throw new NotFoundException('ONG não encontrada.');
    }

    // Verificar se o novo e-mail já pertence a outra ONG
    if (dadosAlterados.email && dadosAlterados.email !== ong.email) {
      const emailExistente = await this.ongRepository.findOne({
        where: { email: dadosAlterados.email },
      });

      if (emailExistente) {
        throw new ConflictException('Este e-mail já está cadastrado.');
      }
    }

    // Verificar se o novo CNPJ já pertence a outra ONG
    if (dadosAlterados.cnpj && dadosAlterados.cnpj !== ong.cnpj) {
      const cnpjExistente = await this.ongRepository.findOne({
        where: { cnpj: dadosAlterados.cnpj },
      });

      if (cnpjExistente) {
        throw new ConflictException('Este CNPJ já está cadastrado.');
      }
    }

    // A senha deve ser alterada somente pela função específica
    const { senha: senhaIgnorada, ...dadosPermitidos } = dadosAlterados;

    Object.assign(ong, dadosPermitidos);

    const ongAtualizada = await this.ongRepository.save(ong);

    return this.removerSenha(ongAtualizada);
  }

  // Alterar senha da ONG
  async alterarSenhaOng(id: string, dadosSenha: alteraSenhaOngDTO) {
    const ong = await this.ongRepository.findOne({
      where: { id },
    });

    if (!ong) {
      throw new NotFoundException('ONG não encontrada.');
    }

    if (!ong.login(dadosSenha.senhaAtual)) {
      throw new UnauthorizedException('Senha atual incorreta.');
    }

    if (dadosSenha.novaSenha !== dadosSenha.confirmarSenha) {
      throw new BadRequestException('A confirmação da nova senha não confere.');
    }

    if (ong.login(dadosSenha.novaSenha)) {
      throw new BadRequestException(
        'A nova senha deve ser diferente da senha atual.',
      );
    }

    ong.trocaSenha(dadosSenha.novaSenha);

    await this.ongRepository.save(ong);

    return {
      mensagem: 'Senha alterada com sucesso.',
    };
  }

  // Retornar perfil da ONG autenticada
  async retornarPerfilPorId(id: string) {
    const ong = await this.ongRepository.findOne({
      where: { id },
    });

    if (!ong) {
      throw new NotFoundException('ONG não encontrada.');
    }

    return this.removerSenha(ong);
  }

  // Atualizar perfil da ONG autenticada
  async atualizarPerfilPorId(id: string, dados: atualizaPerfilOngDTO) {
    const ong = await this.ongRepository.findOne({
      where: { id },
    });

    if (!ong) {
      throw new NotFoundException('ONG não encontrada.');
    }

    const email = dados.email.trim().toLowerCase();

    // Verifica e-mail em outra ONG
    const emailOng = await this.ongRepository.findOne({
      where: { email },
    });

    if (emailOng && emailOng.id !== id) {
      throw new ConflictException('Este e-mail já está cadastrado.');
    }

    // Verifica e-mail em usuário
    const emailUsuario = await this.usuarioRepository.findOne({
      where: { email },
    });

    if (emailUsuario) {
      throw new ConflictException('Este e-mail já está cadastrado.');
    }

    // Verifica CNPJ
    const cnpjExistente = await this.ongRepository.findOne({
      where: { cnpj: dados.cnpj },
    });

    if (cnpjExistente && cnpjExistente.id !== id) {
      throw new ConflictException('Este CNPJ já está cadastrado.');
    }

    // Verifica razão social
    const razaoSocialExistente = await this.ongRepository.findOne({
      where: { razaoSocial: dados.razaoSocial },
    });

    if (razaoSocialExistente && razaoSocialExistente.id !== id) {
      throw new ConflictException('Esta razão social já está cadastrada.');
    }

    // Verifica telefone
    const telefoneExistente = await this.ongRepository.findOne({
      where: { telefone: dados.telefone },
    });

    if (telefoneExistente && telefoneExistente.id !== id) {
      throw new ConflictException('Este telefone já está cadastrado.');
    }

    ong.nome = dados.nome.trim();
    ong.razaoSocial = dados.razaoSocial.trim();
    ong.cnpj = dados.cnpj;
    ong.email = email;
    ong.telefone = dados.telefone;
    ong.cidade = dados.cidade.trim();
    ong.endereco = dados.endereco.trim();

    const ongAtualizada = await this.ongRepository.save(ong);

    return {
      data: ongAtualizada.id,
      message: 'Perfil da ONG atualizado com sucesso.',
    };
  }

  // Excluir ONG
  async apagarOngPorId(id: string) {
    const ong = await this.ongRepository.findOne({
      where: { id },
    });

    if (!ong) {
      throw new NotFoundException('ONG não encontrada.');
    }

    try {
      await this.ongRepository.remove(ong);

      return {
        mensagem: 'ONG excluída com sucesso.',
      };
    } catch {
      throw new BadRequestException(
        'Não foi possível excluir a ONG. Verifique se existem pets ou adoções vinculados.',
      );
    }
  }

  // Login da ONG
  async validaLogin(email: string, senha: string) {
    const ong = await this.ongRepository.findOne({
      where: { email },
    });

    if (!ong || !ong.login(senha)) {
      throw new UnauthorizedException('E-mail ou senha inválidos.');
    }

    return this.removerSenha(ong);
  }

  // Remove a senha antes de retornar os dados da ONG
  private removerSenha(ong: Ong) {
    const { senha, ...dadosOng } = ong;
    return dadosOng;
  }
}
