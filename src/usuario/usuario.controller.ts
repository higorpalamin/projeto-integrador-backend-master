import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { usuarioService } from './usuario.service.js';
import { criaUsuarioDTO } from './dto/criaUsuario.dto.js';
import { alteraUsuarioDTO } from './dto/alteraUsuario.dto.js';
import { LoginUsuarioDTO } from './dto/login.dto.js';

@Controller('/usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: usuarioService) {}

  @Post('/cadastro')
  async cadastroUsuario(@Body() dadosUsuario: criaUsuarioDTO): Promise<any> {
    let retorno = await this.usuarioService.cadastrarUsuario(dadosUsuario);
    if (retorno) {
      return {
        message: 'Cadastro efetuado com sucesso!',
        id: retorno,
      };
    } else {
      return {
        message: 'Cadastro não efetuado',
        id: null,
      };
    }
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
