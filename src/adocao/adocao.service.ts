import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { DataSource } from 'typeorm';
import { v4 as uuid } from 'uuid';

import { Adocao, StatusAdocao } from './adocao.entity.js';
import { criaAdocaoDTO } from './dto/criaAdocao.dto.js';

import { Pet, StatusPet } from '../pet/pet.entity.js';
import { Usuario } from '../usuario/usuario.entity.js';

@Injectable()
export class adocaoService {
  constructor(
    @Inject('DATA_SOURCE')
    private dataSource: DataSource,
  ) {}

  // Criar solicitação de adoção
  async cadastrarAdocao(dados: criaAdocaoDTO) {
    return this.dataSource.transaction(async (manager) => {
      // Buscar e bloquear o pet durante a transação
      const pet = await manager.findOne(Pet, {
        where: { id: dados.idPet },
        relations: { ong: true },
        lock: { mode: 'pessimistic_write' },
      });

      if (!pet) {
        throw new NotFoundException('Pet não encontrado.');
      }

      if (pet.status !== StatusPet.DISPONIVEL) {
        throw new ConflictException(
          'Este pet não está disponível para adoção.',
        );
      }

      const usuario = await manager.findOne(Usuario, {
        where: { id: dados.idUsuario },
      });

      if (!usuario) {
        throw new NotFoundException('Usuário não encontrado.');
      }

      if (!pet.ong) {
        throw new BadRequestException(
          'O pet não possui uma ONG responsável cadastrada.',
        );
      }

      // Criar solicitação
      const adocao = manager.create(Adocao, {
        id_adocao: uuid(),
        espacoAdequado: dados.espacoAdequado,
        passeiosDiarios: dados.passeiosDiarios,
        filhosMenores: dados.filhosMenores,
        condicoesVeterinarias: dados.condicoesVeterinarias,
        justificativa: dados.justificativa,
        dataSolicitacao: new Date(),
        status: StatusAdocao.PENDENTE,
        usuario,
        pet,
        ong: pet.ong,
      });

      // Alterar status do pet
      pet.status = StatusPet.EM_PROCESSO;

      await manager.save(Pet, pet);

      const adocaoSalva = await manager.save(Adocao, adocao);

      return this.removerSenhas(adocaoSalva);
    });
  }

  // Listar todas as solicitações
  async retornarTodasAdocoes() {
    const adocoes = await this.dataSource.getRepository(Adocao).find({
      relations: {
        usuario: true,
        pet: true,
        ong: true,
      },
      order: {
        dataSolicitacao: 'DESC',
      },
    });

    return adocoes.map((adocao) => this.removerSenhas(adocao));
  }

  // Buscar solicitação por ID
  async retornarAdocaoPorID(id: string) {
    const adocao = await this.dataSource.getRepository(Adocao).findOne({
      where: { id_adocao: id },
      relations: {
        usuario: true,
        pet: true,
        ong: true,
      },
    });

    if (!adocao) {
      throw new NotFoundException('Solicitação de adoção não encontrada.');
    }

    return this.removerSenhas(adocao);
  }

  // Listar solicitações de um usuário
  async retornarAdocoesPorUsuario(idUsuario: string) {
    const adocoes = await this.dataSource.getRepository(Adocao).find({
      where: {
        usuario: { id: idUsuario },
      },
      relations: {
        usuario: true,
        pet: true,
        ong: true,
      },
      order: {
        dataSolicitacao: 'DESC',
      },
    });

    return adocoes.map((adocao) => this.removerSenhas(adocao));
  }

  // Listar solicitações recebidas por uma ONG
  async retornarAdocoesPorOng(idOng: string) {
    const adocoes = await this.dataSource.getRepository(Adocao).find({
      where: {
        ong: { id: idOng },
      },
      relations: {
        usuario: true,
        pet: true,
        ong: true,
      },
      order: {
        dataSolicitacao: 'DESC',
      },
    });

    return adocoes.map((adocao) => this.removerSenhas(adocao));
  }

  // Aprovar solicitação
  async aprovarAdocao(id: string) {
    return this.dataSource.transaction(async (manager) => {
      const adocao = await manager.findOne(Adocao, {
        where: { id_adocao: id },
        relations: {
          pet: true,
        },
        lock: { mode: 'pessimistic_write' },
      });

      if (!adocao) {
        throw new NotFoundException('Solicitação de adoção não encontrada.');
      }

      if (adocao.status !== StatusAdocao.PENDENTE) {
        throw new ConflictException('Esta solicitação já foi analisada.');
      }

      const pet = await manager.findOne(Pet, {
        where: { id: adocao.pet?.id },
        lock: { mode: 'pessimistic_write' },
      });

      if (!pet) {
        throw new NotFoundException('Pet não encontrado.');
      }

      adocao.status = StatusAdocao.APROVADA;
      pet.status = StatusPet.ADOTADO;

      await manager.save(Pet, pet);
      await manager.save(Adocao, adocao);

      const adocaoAtualizada = await manager.findOne(Adocao, {
        where: { id_adocao: id },
        relations: {
          usuario: true,
          pet: true,
          ong: true,
        },
      });

      return this.removerSenhas(adocaoAtualizada!);
    });
  }

  // Recusar solicitação
  async recusarAdocao(id: string) {
    return this.dataSource.transaction(async (manager) => {
      const adocao = await manager.findOne(Adocao, {
        where: { id_adocao: id },
        relations: {
          pet: true,
        },
        lock: { mode: 'pessimistic_write' },
      });

      if (!adocao) {
        throw new NotFoundException('Solicitação de adoção não encontrada.');
      }

      if (adocao.status !== StatusAdocao.PENDENTE) {
        throw new ConflictException('Esta solicitação já foi analisada.');
      }

      const pet = await manager.findOne(Pet, {
        where: { id: adocao.pet?.id },
        lock: { mode: 'pessimistic_write' },
      });

      if (!pet) {
        throw new NotFoundException('Pet não encontrado.');
      }

      adocao.status = StatusAdocao.RECUSADA;
      pet.status = StatusPet.DISPONIVEL;

      await manager.save(Pet, pet);
      await manager.save(Adocao, adocao);

      const adocaoAtualizada = await manager.findOne(Adocao, {
        where: { id_adocao: id },
        relations: {
          usuario: true,
          pet: true,
          ong: true,
        },
      });

      return this.removerSenhas(adocaoAtualizada!);
    });
  }

  // Remove senhas das relações antes de retornar os dados
  private removerSenhas(adocao: Adocao) {
    const usuario = adocao.usuario
      ? { ...adocao.usuario, senha: undefined }
      : undefined;

    const ong = adocao.ong ? { ...adocao.ong, senha: undefined } : undefined;

    return {
      ...adocao,
      usuario,
      ong,
    };
  }
}
