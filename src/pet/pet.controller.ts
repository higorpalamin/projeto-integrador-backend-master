import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';

import { petService } from './pet.service.js';
import { Pet, StatusPet } from './pet.entity.js';
import { criarPetDTO } from './dto/criarPet.dto.js';
import { alterarPetDTO } from './dto/alterarPet.dto.js';

@Controller('/pet')
export class petController {
  constructor(private readonly petService: petService) {}

  // CADASTRAR PET
  @Post()
  cadastrarPet(@Body() dadosPet: criarPetDTO, @Body('idOng') idOng: string) {
    return this.petService.cadastrarPet(dadosPet, idOng);
  }

  // RETORNAR TODOS OS PETS
  @Get()
  retornarTodosPets() {
    return this.petService.retornarTodosPets();
  }

  // RETORNAR PETS DISPONIVEIS
  @Get('/disponiveis')
  retornarPetsDisponiveis() {
    return this.petService.retornarPetsDisponiveis();
  }

  // RETORNAR PETS DE UMA ONG
  @Get('/ong/:idOng')
  retornarPetsPorOng(@Param('idOng') idOng: string) {
    return this.petService.retornarPetsPorOng(idOng);
  }

  // RETORNAR PET POR ID
  @Get('/:id')
  retornarPetPorID(@Param('id') id: string) {
    return this.petService.retornarPetPorID(id);
  }

  // ALTERAR PET
  @Put('/:id')
  alterarPetPorId(
    @Param('id') id: string,
    @Body() dadosAlterados: alterarPetDTO,
  ) {
    return this.petService.alterarPetPorId(id, dadosAlterados);
  }

  // ALTERAR STATUS DO PET
  @Patch('/:id/status')
  atualizarStatusPet(
    @Param('id') id: string,
    @Body('status') status: StatusPet,
  ) {
    return this.petService.atualizarStatusPet(id, status);
  }

  // EXCLUIR PET
  @Delete('/:id')
  apagaPetPorId(@Param('id') id: string) {
    return this.petService.apagaPetPorId(id);
  }
}
