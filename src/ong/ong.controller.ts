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
import { ongService } from './ong.service.js';
import { criaOngDTO } from './dto/criaOng.dto.js';
import { alteraOngDTO } from './dto/alteraOng.dto.js';
import { alteraSenhaOngDTO } from './dto/alteraSenhaOng.dto.js';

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

  // Buscar ONG por ID
  @Get('/:id')
  retornarOngPorID(@Param('id') id: string) {
    return this.ongService.retornarOngPorID(id);
  }

  // Alterar dados da ONG
  @Put('/:id')
  alterarOngPorId(
    @Param('id') id: string,
    @Body() dadosAlterados: alteraOngDTO,
  ) {
    return this.ongService.alterarOngPorId(id, dadosAlterados);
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
