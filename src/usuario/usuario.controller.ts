import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { usuarioService } from './usuario.service.js';
import { criaUsuarioDTO } from './dto/criaUsuario.dto.js';
import { alteraUsuarioDTO } from './dto/alteraUsuario.dto.js';
import { LoginUsuarioDTO } from './dto/login.dto.js';
import { jwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { atualizaPerfilDTO } from './dto/atualizaPerfil.dto.js';
import { alterarSenhaDTO } from './dto/alterarSenha.dto.js';

@Controller('/usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: usuarioService) {}

  @Post('/cadastro')
  async cadastroUsuario(@Body() dadosUsuario: criaUsuarioDTO) {
    const id = await this.usuarioService.cadastrarUsuario(dadosUsuario);

    return {
      message: 'Cadastro efetuado com sucesso!',
      id,
    };
  }

  @Post('/login')
  async loginUsuario(@Body() login: LoginUsuarioDTO): Promise<any> {
    const usuario = await this.usuarioService.validaLogin(
      login.email,
      login.senha,
    );
    if (usuario) {
      return {
        message: 'Login efetuado com sucesso',
        usuario: {
          id: usuario.id,
          nome: usuario.nome,
          email: usuario.email,
          role: 'USUARIO',
          cpf: usuario.cpf,
          dataNascimento: usuario.dataNascimento,
          telefone: usuario.telefone,
        },
      };
    } else {
      return {
        message: 'Email ou senha incorretos',
        usuario: null,
      };
    }
  }

  @Get()
  async retornarTodosUsuariosCadastrados(): Promise<any> {
    return {
      message: 'Consulta de todos os usuarios efetuada',
      usuarios: await this.usuarioService.retornarTodosUsuarios(),
    };
  }

  @Put('/perfil')
  @UseGuards(jwtAuthGuard)
  async atualizarMeuPerfil(
    @Req() req: { user: { id: string } },
    @Body() dados: atualizaPerfilDTO,
  ) {
    return this.usuarioService.atualizarPerfilPorId(req.user.id, dados);
  }

  @Put('/perfil/senha')
  @UseGuards(jwtAuthGuard)
  async alterarMinhaSenha(
    @Req() req: { user: { id: string } },
    @Body() dados: alterarSenhaDTO,
  ) {
    return this.usuarioService.alterarSenhaPorId(req.user.id, dados);
  }

  @Get('/perfil')
  @UseGuards(jwtAuthGuard)
  async retornarMeuPerfil(@Req() req: { user: { id: string } }) {
    return this.usuarioService.retornarPerfilPorId(req.user.id);
  }

  @Get('/:id')
  async retornarUsuarioID(@Param('id') id: string): Promise<any> {
    // fazer consulta por id
    let resultado = await this.usuarioService.retornarUsuarioPorID(id);

    if (resultado) {
      return {
        message: 'usuario com id unico localizado',
        id: resultado,
      };
    } else {
      return {
        message: 'usuario não localizado',
        id: null,
      };
    }
  }

  @Put('/:id')
  async atualizaUsuario(
    @Param('id') id: string,
    @Body() novosDados: alteraUsuarioDTO,
  ): Promise<any> {
    const retorno = await this.usuarioService.alterarUsuarioPorId(
      id,
      novosDados,
    );
    if (retorno) {
      return {
        message: 'usuario atualizado',
        id: retorno,
      };
    } else {
      return {
        message: 'usuario não atualizado',
        id: null,
      };
    }
  }

  @Delete('/:id')
  async removeUsuarioPorId(@Param('id') id: string): Promise<any> {
    const usuarioRemovido = await this.usuarioService.apagaUsuarioPorId(id);
    return {
      usuario: usuarioRemovido,
      message: 'Usuario removido.',
    };
  }
}
