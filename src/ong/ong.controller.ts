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
  Req,
  UseGuards,
} from '@nestjs/common';
import { ongService } from './ong.service.js';
import { criaOngDTO } from './dto/criaOng.dto.js';
import { alteraSenhaOngDTO } from './dto/alteraSenhaOng.dto.js';
import { jwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { atualizaPerfilOngDTO } from './dto/atualizaPerfilOng.dto.js';

@Controller('/ong')
export class ongController {
  constructor(private readonly ongService: ongService) {}

  // Cadastrar ONG
  @Post('/cadastro')
  async cadastrarOng(@Body() dadosOng: criaOngDTO) {
    const id = await this.ongService.cadastrarOng(dadosOng);

    return {
      message: 'Cadastro efetuado com sucesso!',
      id,
    };
  }

  // Login da ONG
  @Post('/login')
  validaLogin(@Body('email') email: string, @Body('senha') senha: string) {
    return this.ongService.validaLogin(email, senha);
  }

  // Listar todas as ONGs
  @Get()
  retornarTodasOngs() {
    return this.ongService.retornarTodasOngs();
  }

  // Consultar perfil da ONG autenticada
  @Get('/perfil')
  @UseGuards(jwtAuthGuard)
  async retornarMeuPerfil(@Req() req: { user: { id: string; tipo: string } }) {
    if (req.user.tipo !== 'ONG') {
      throw new ForbiddenException('Acesso permitido somente para ONGs.');
    }

    return this.ongService.retornarPerfilPorId(req.user.id);
  }

  // Atualizar perfil da ONG autenticada
  @Put('/perfil')
  @UseGuards(jwtAuthGuard)
  async atualizarMeuPerfil(
    @Req() req: { user: { id: string; tipo: string } },
    @Body() dados: atualizaPerfilOngDTO,
  ) {
    if (req.user.tipo !== 'ONG') {
      throw new ForbiddenException('Acesso permitido somente para ONGs.');
    }

    return this.ongService.atualizarPerfilPorId(req.user.id, dados);
  }

  @Put('/perfil/senha')
  @UseGuards(jwtAuthGuard)
  async alterarMinhaSenha(
    @Req() req: { user: { id: string; tipo: string } },
    @Body() dadosSenha: alteraSenhaOngDTO,
  ) {
    if (req.user.tipo !== 'ONG') {
      throw new ForbiddenException('Acesso permitido somente para ONGs.');
    }

    return this.ongService.alterarSenhaOng(req.user.id, dadosSenha);
  }

  // Buscar ONG por ID
  @Get('/:id')
  retornarOngPorID(@Param('id') id: string) {
    return this.ongService.retornarOngPorID(id);
  }

  // Alterar senha da ONG
  @Patch('/:id/senha')
  alterarSenhaOng(
    @Param('id') id: string,
    @Body() dadosSenha: alteraSenhaOngDTO,
  ) {
    return this.ongService.alterarSenhaOng(id, dadosSenha);
  }

  // Excluir ONG
  @Delete('/:id')
  apagarOngPorId(@Param('id') id: string) {
    return this.ongService.apagarOngPorId(id);
  }
}
