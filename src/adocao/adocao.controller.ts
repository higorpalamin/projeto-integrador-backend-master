import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';

import { adocaoService } from './adocao.service.js';
import { criaAdocaoDTO } from './dto/criaAdocao.dto.js';

@Controller('/adocao')
export class adocaoController {
  constructor(private readonly adocaoService: adocaoService) {}

  // Criar solicitação
  @Post()
  cadastrarAdocao(@Body() dadosAdocao: criaAdocaoDTO) {
    return this.adocaoService.cadastrarAdocao(dadosAdocao);
  }

  // Listar todas as solicitações
  @Get()
  retornarTodasAdocoes() {
    return this.adocaoService.retornarTodasAdocoes();
  }

  // Listar solicitações de um usuário
  @Get('/usuario/:idUsuario')
  retornarAdocoesPorUsuario(@Param('idUsuario') idUsuario: string) {
    return this.adocaoService.retornarAdocoesPorUsuario(idUsuario);
  }

  // Listar solicitações recebidas por uma ONG
  @Get('/ong/:idOng')
  retornarAdocoesPorOng(@Param('idOng') idOng: string) {
    return this.adocaoService.retornarAdocoesPorOng(idOng);
  }

  // Aprovar solicitação
  @Patch('/:id/aprovar')
  aprovarAdocao(@Param('id') id: string) {
    return this.adocaoService.aprovarAdocao(id);
  }

  // Recusar solicitação
  @Patch('/:id/recusar')
  recusarAdocao(@Param('id') id: string) {
    return this.adocaoService.recusarAdocao(id);
  }

  // Buscar solicitação por ID
  @Get('/:id')
  retornarAdocaoPorID(@Param('id') id: string) {
    return this.adocaoService.retornarAdocaoPorID(id);
  }
}
