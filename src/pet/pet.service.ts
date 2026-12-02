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
    } catch (error) {
      throw new InternalServerErrorException('Erro ao cadastrar pet');
    }
  }

  // RETORNAR TODOS OS PETS
  async retornarTodosPets(): Promise<Pet[]> {
    return this.petRepository.find({
      relations: {
        ong: true,
      },
    });
  }

  // RETORNAR PETS DISPONIVEIS PARA ADOCAO
  async retornarPetsDisponiveis(): Promise<Pet[]> {
    return this.petRepository.find({
      where: {
        status: StatusPet.DISPONIVEL,
      },
      relations: {
        ong: true,
      },
    });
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

    return pet;
  }

  // RETORNAR PETS CADASTRADOS POR UMA ONG
  async retornarPetsPorOng(idOng: string): Promise<Pet[]> {
    return this.petRepository.find({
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
  }

  // ALTERAR PET POR ID
  async alterarPetPorId(id: string, dadosAlterados: alterarPetDTO) {
    const pet = await this.petRepository.findOne({
      where: { id },
    });

    if (!pet) {
      throw new NotFoundException('Pet não encontrado.');
    }

    Object.assign(pet, dadosAlterados);

    return this.petRepository.save(pet);
  }

  // ATUALIZAR STATUS DO PET
  async atualizarStatusPet(id: string, status: StatusPet) {
    const pet = await this.retornarPetPorID(id);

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
  async apagaPetPorId(id: string) {
    const pet = await this.retornarPetPorID(id);

    try {
      await this.petRepository.remove(pet);

      return {
        data: pet.id,
        message: 'Pet excluído com sucesso',
      };
    } catch (error) {
      throw new BadRequestException(
        'Não foi possível excluir o pet. Verifique se existem adoções vinculadas.',
      );
    }
  }
}
