import {
  BadRequestException,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';

import { Repository } from 'typeorm';
import { v4 as uuid } from 'uuid';

import { Pet, StatusPet } from './pet.entity.js';
import { Ong } from '../ong/ong.entity.js';
import { criarPetDTO } from './dto/criarPet.dto.js';
import { alterarPetDTO } from './dto/alterarPet.dto.js';


@Injectable()
export class petService {
  constructor(
    @Inject('PET_REPOSITORY')
    private petRepository: Repository<Pet>,

    @Inject('ONG_REPOSITORY')
    private ongRepository: Repository<Ong>,
  ) {}

  // LOCALIZAR PET PERTENCENTE À ONG
  private async buscarPetDaOng(id: string, idOng: string) {
    const pet = await this.petRepository.findOne({
      where: {
        id,
        ong: { id: idOng },
      },
      relations: {
        adocoes: true,
      },
    });

    if (!pet) {
      throw new NotFoundException(
        'Pet não encontrado ou não pertence a esta ONG.',
      );
    }

    return pet;
  }

  // REMOVER SENHA DA ONG RELACIONADA AO PET
  private removerSenhaOng(pet: Pet): Pet {
    if (pet.ong) {
      const ong = { ...pet.ong };

      delete (ong as Partial<Ong>).senha;

      pet.ong = ong as Ong;
    }

    return pet;
  }

  // CADASTRAR PET
  async cadastrarPet(dadosPet: criarPetDTO, idOng: string) {
    const ong = await this.ongRepository.findOne({
      where: { id: idOng },
    });

    if (!ong) {
      throw new NotFoundException('ONG não localizada');
    }

    const pet = this.petRepository.create({
      id: uuid(),
      nome: dadosPet.nome,
      especie: dadosPet.especie,
      raca: dadosPet.raca,
      sexo: dadosPet.sexo,
      idade: dadosPet.idade,
      isVacinado: dadosPet.isVacinado,
      isCastrado: dadosPet.isCastrado,
      porte: dadosPet.porte,
      cidade: dadosPet.cidade,
      responsavel: dadosPet.responsavel,
      desc: dadosPet.desc,
      image: dadosPet.image,
      status: StatusPet.DISPONIVEL,
      dataCriacao: new Date(),
      ong,
    });

    try {
      await this.petRepository.save(pet);

      return {
        data: pet.id,
        message: 'Pet cadastrado com sucesso',
      };
    } catch {
      throw new InternalServerErrorException('Erro ao cadastrar pet');
    }
  }

  // RETORNAR TODOS OS PETS
/*   async retornarTodosPets(): Promise<Pet[]> {
    const pets = await this.petRepository.find({
      relations: {
        ong: true,
      },
    });

    return pets.map((pet) => this.removerSenhaOng(pet));
  } */

  // RETORNAR PETS DISPONIVEIS PARA ADOCAO
  async retornarPetsDisponiveis(): Promise<Pet[]> {
    const pets = await this.petRepository.find({
      where: {
        status: StatusPet.DISPONIVEL,
      },
      relations: {
        ong: true,
      },
    });

    return pets.map((pet) => this.removerSenhaOng(pet));
  }

  // RETORNAR PET POR ID
  async retornarPetPorID(id: string): Promise<Pet> {
    const pet = await this.petRepository.findOne({
      where: { id },
      relations: {
        ong: true,
        adocoes: true,
      },
    });

    if (!pet) {
      throw new NotFoundException('Pet não localizado');
    }

    return this.removerSenhaOng(pet);
  }

  // RETORNAR PETS CADASTRADOS POR UMA ONG
  async retornarPetsPorOng(idOng: string): Promise<Pet[]> {
    const pets = await this.petRepository.find({
      where: {
        ong: { id: idOng },
      },
      relations: {
        ong: true,
      },
      order: {
        dataCriacao: 'DESC',
      },
    });

    return pets.map((pet) => this.removerSenhaOng(pet));
  }

  // ALTERAR PET POR ID
  async alterarPetPorId(
    id: string,
    dadosAlterados: alterarPetDTO,
    idOng: string,
  ) {
    const pet = await this.buscarPetDaOng(id, idOng);

    Object.assign(pet, dadosAlterados);

    await this.petRepository.save(pet);

    return {
      data: pet.id,
      message: 'Pet alterado com sucesso',
    };
  }

  // ATUALIZAR STATUS DO PET
  async atualizarStatusPet(id: string, status: StatusPet, idOng: string) {
    const pet = await this.buscarPetDaOng(id, idOng);

    if (!Object.values(StatusPet).includes(status)) {
      throw new BadRequestException('Status do pet inválido');
    }

    pet.status = status;

    await this.petRepository.save(pet);

    return {
      data: pet.id,
      status: pet.status,
      message: 'Status do pet atualizado com sucesso',
    };
  }

  // EXCLUIR PET POR ID
  async apagaPetPorId(id: string, idOng: string) {
    const pet = await this.buscarPetDaOng(id, idOng);

    try {
      await this.petRepository.remove(pet);

      return {
        data: pet.id,
        message: 'Pet excluído com sucesso',
      };
    } catch {
      throw new BadRequestException(
        'Não foi possível excluir o pet. Verifique se existem adoções vinculadas.',
      );
    }
  }
}
