import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Request,
  UseGuards,
} from '@nestjs/common';

import { petService } from './pet.service.js';
import { StatusPet } from './pet.entity.js';
import { criarPetDTO } from './dto/criarPet.dto.js';
import { alterarPetDTO } from './dto/alterarPet.dto.js';

import { jwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('/pet')
export class petController {
  constructor(private readonly petService: petService) {}

  // Verifica se a conta autenticada é uma ONG.
  private validarOng(req: any): string {
    if (req.user.tipo !== 'ONG') {
      throw new ForbiddenException(
        'Somente ONGs podem realizar esta operação.',
      );
    }

    return req.user.id;
  }

  // CADASTRAR PET
  @UseGuards(jwtAuthGuard)
  @Post()
  cadastrarPet(@Body() dadosPet: criarPetDTO, @Request() req: any) {
    const idOng = this.validarOng(req);

    return this.petService.cadastrarPet(dadosPet, idOng);
  }

  // RETORNAR TODOS OS PETS
  /*   @Get()
  retornarTodosPets() {
    return this.petService.retornarTodosPets();
  } */

  // RETORNAR PETS DISPONIVEIS
  @Get()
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
  @UseGuards(jwtAuthGuard)
  @Put('/:id')
  alterarPetPorId(
    @Param('id') id: string,
    @Body() dadosAlterados: alterarPetDTO,
    @Request() req: any,
  ) {
    const idOng = this.validarOng(req);

    return this.petService.alterarPetPorId(id, dadosAlterados, idOng);
  }

  // ALTERAR STATUS DO PET
  @UseGuards(jwtAuthGuard)
  @Patch('/:id/status')
  atualizarStatusPet(
    @Param('id') id: string,
    @Body('status') status: StatusPet,
    @Request() req: any,
  ) {
    const idOng = this.validarOng(req);

    return this.petService.atualizarStatusPet(id, status, idOng);
  }

  // EXCLUIR PET
  @UseGuards(jwtAuthGuard)
  @Delete('/:id')
  apagaPetPorId(@Param('id') id: string, @Request() req: any) {
    const idOng = this.validarOng(req);

    return this.petService.apagaPetPorId(id, idOng);
  }
}
