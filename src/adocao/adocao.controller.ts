import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';

import { adocaoService } from './adocao.service.js';
import { criaAdocaoDTO } from './dto/criaAdocao.dto.js';

import { jwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('/adocao')
@UseGuards(jwtAuthGuard)
export class adocaoController {
  constructor(private readonly adocaoService: adocaoService) {}

  // Verificar se a conta é de usuário
  private validarUsuario(req: any): string {
    if (req.user.tipo !== 'USUARIO') {
      throw new ForbiddenException('Somente usuários podem solicitar adoções.');
    }

    return req.user.id;
  }

  // Verificar se a conta é de ONG
  private validarOng(req: any): string {
    if (req.user.tipo !== 'ONG') {
      throw new ForbiddenException(
        'Somente ONGs podem realizar esta operação.',
      );
    }

    return req.user.id;
  }

  // CRIAR SOLICITAÇÃO
  @Post()
  cadastrarAdocao(@Body() dadosAdocao: criaAdocaoDTO, @Request() req: any) {
    const idUsuario = this.validarUsuario(req);

    return this.adocaoService.cadastrarAdocao(dadosAdocao, idUsuario);
  }

  // LISTAR SOLICITAÇÕES DO USUÁRIO AUTENTICADO
  @Get('/minhas')
  retornarMinhasAdocoes(@Request() req: any) {
    const idUsuario = this.validarUsuario(req);

    return this.adocaoService.retornarAdocoesPorUsuario(idUsuario);
  }

  // LISTAR SOLICITAÇÕES RECEBIDAS PELA ONG AUTENTICADA
  @Get('/recebidas')
  retornarAdocoesRecebidas(@Request() req: any) {
    const idOng = this.validarOng(req);

    return this.adocaoService.retornarAdocoesPorOng(idOng);
  }

  // APROVAR SOLICITAÇÃO
  @Patch('/:id/aprovar')
  aprovarAdocao(@Param('id') id: string, @Request() req: any) {
    const idOng = this.validarOng(req);

    return this.adocaoService.aprovarAdocao(id, idOng);
  }

  // RECUSAR SOLICITAÇÃO
  @Patch('/:id/recusar')
  recusarAdocao(@Param('id') id: string, @Request() req: any) {
    const idOng = this.validarOng(req);

    return this.adocaoService.recusarAdocao(id, idOng);
  }

  // BUSCAR SOLICITAÇÃO POR ID
  @Get('/:id')
  retornarAdocaoPorID(@Param('id') id: string, @Request() req: any) {
    if (req.user.tipo === 'USUARIO') {
      return this.adocaoService.retornarAdocaoPorID(id, req.user.id, 'USUARIO');
    }

    if (req.user.tipo === 'ONG') {
      return this.adocaoService.retornarAdocaoPorID(id, req.user.id, 'ONG');
    }

    throw new ForbiddenException('Tipo de conta não autorizado.');
  }
}
