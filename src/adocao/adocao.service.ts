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

type TipoConta = 'USUARIO' | 'ONG';

@Injectable()
export class adocaoService {
  constructor(
    @Inject('DATA_SOURCE')
    private dataSource: DataSource,
  ) {}

  // CRIAR SOLICITAÇÃO DE ADOÇÃO
  async cadastrarAdocao(dados: criaAdocaoDTO, idUsuario: string) {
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
        where: { id: idUsuario },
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

  // BUSCAR SOLICITAÇÃO POR ID
  async retornarAdocaoPorID(id: string, idConta: string, tipo: TipoConta) {
    const where =
      tipo === 'USUARIO'
        ? {
            id_adocao: id,
            usuario: { id: idConta },
          }
        : {
            id_adocao: id,
            ong: { id: idConta },
          };

    const adocao = await this.dataSource.getRepository(Adocao).findOne({
      where,
      relations: {
        usuario: true,
        pet: {
          ong: true,
        },
        ong: true,
      },
    });

    if (!adocao) {
      throw new NotFoundException('Solicitação de adoção não encontrada.');
    }

    return this.removerSenhas(adocao);
  }

  // LISTAR SOLICITAÇÕES DE UM USUÁRIO
  async retornarAdocoesPorUsuario(idUsuario: string) {
    const adocoes = await this.dataSource.getRepository(Adocao).find({
      where: {
        usuario: { id: idUsuario },
      },
      relations: {
        usuario: true,
        pet: {
          ong: true,
        },
        ong: true,
      },
      order: {
        dataSolicitacao: 'DESC',
      },
    });

    return adocoes.map((adocao) => this.removerSenhas(adocao));
  }

  // LISTAR SOLICITAÇÕES RECEBIDAS POR UMA ONG
  async retornarAdocoesPorOng(idOng: string) {
    const adocoes = await this.dataSource.getRepository(Adocao).find({
      where: {
        ong: { id: idOng },
      },
      relations: {
        usuario: true,
        pet: {
          ong: true,
        },
        ong: true,
      },
      order: {
        dataSolicitacao: 'DESC',
      },
    });

    return adocoes.map((adocao) => this.removerSenhas(adocao));
  }

  // APROVAR SOLICITAÇÃO
  async aprovarAdocao(id: string, idOng: string) {
    return this.dataSource.transaction(async (manager) => {
      const adocao = await manager.findOne(Adocao, {
        where: {
          id_adocao: id,
          ong: { id: idOng },
        },
        relations: {
          pet: true,
        },
        lock: { mode: 'pessimistic_write' },
      });

      if (!adocao) {
        throw new NotFoundException(
          'Solicitação não encontrada ou não pertence a esta ONG.',
        );
      }

      if (adocao.status !== StatusAdocao.PENDENTE) {
        throw new ConflictException('Esta solicitação já foi analisada.');
      }

      const pet = await manager.findOne(Pet, {
        where: {
          id: adocao.pet.id,
          ong: { id: idOng },
        },
        lock: { mode: 'pessimistic_write' },
      });

      if (!pet) {
        throw new NotFoundException('Pet não encontrado.');
      }

      if (pet.status !== StatusPet.EM_PROCESSO) {
        throw new ConflictException(
          'O status atual do pet não permite aprovar esta solicitação.',
        );
      }

      adocao.status = StatusAdocao.APROVADA;
      pet.status = StatusPet.ADOTADO;

      await manager.save(Pet, pet);
      await manager.save(Adocao, adocao);

      const adocaoAtualizada = await manager.findOne(Adocao, {
        where: { id_adocao: id },
        relations: {
          usuario: true,
          pet: {
            ong: true,
          },
          ong: true,
        },
      });

      return this.removerSenhas(adocaoAtualizada!);
    });
  }

  // RECUSAR SOLICITAÇÃO
  async recusarAdocao(id: string, idOng: string) {
    return this.dataSource.transaction(async (manager) => {
      const adocao = await manager.findOne(Adocao, {
        where: {
          id_adocao: id,
          ong: { id: idOng },
        },
        relations: {
          pet: true,
        },
        lock: { mode: 'pessimistic_write' },
      });

      if (!adocao) {
        throw new NotFoundException(
          'Solicitação não encontrada ou não pertence a esta ONG.',
        );
      }

      if (adocao.status !== StatusAdocao.PENDENTE) {
        throw new ConflictException('Esta solicitação já foi analisada.');
      }

      const pet = await manager.findOne(Pet, {
        where: {
          id: adocao.pet.id,
          ong: { id: idOng },
        },
        lock: { mode: 'pessimistic_write' },
      });

      if (!pet) {
        throw new NotFoundException('Pet não encontrado.');
      }

      if (pet.status !== StatusPet.EM_PROCESSO) {
        throw new ConflictException(
          'O status atual do pet não permite recusar esta solicitação.',
        );
      }

      adocao.status = StatusAdocao.RECUSADA;
      pet.status = StatusPet.DISPONIVEL;

      await manager.save(Pet, pet);
      await manager.save(Adocao, adocao);

      const adocaoAtualizada = await manager.findOne(Adocao, {
        where: { id_adocao: id },
        relations: {
          usuario: true,
          pet: {
            ong: true,
          },
          ong: true,
        },
      });

      return this.removerSenhas(adocaoAtualizada!);
    });
  }

  // REMOVER SENHAS DAS RELAÇÕES
  private removerSenhas(adocao: Adocao) {
    const usuario = adocao.usuario
      ? { ...adocao.usuario, senha: undefined }
      : undefined;

    const ong = adocao.ong ? { ...adocao.ong, senha: undefined } : undefined;

    const pet = adocao.pet
      ? {
          ...adocao.pet,
          ong: adocao.pet.ong
            ? {
                ...adocao.pet.ong,
                senha: undefined,
              }
            : undefined,
        }
      : undefined;

    return {
      ...adocao,
      usuario,
      ong,
      pet,
    };
  }
}
