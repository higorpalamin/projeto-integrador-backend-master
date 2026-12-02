import {
  ConflictException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';

import { Usuario } from '../usuario/usuario.entity.js';
import { Ong } from '../ong/ong.entity.js';

import { loginDTO } from './dto/login.dto.js';

export type TipoUsuario = 'USUARIO' | 'ONG';

@Injectable()
export class authService {
  constructor(
    @Inject('USUARIO_REPOSITORY')
    private usuarioRepository: Repository<Usuario>,

    @Inject('ONG_REPOSITORY')
    private ongRepository: Repository<Ong>,

    private jwtService: JwtService,
  ) {}

  async login(dadosLogin: loginDTO) {
    const email = dadosLogin.email.trim().toLowerCase();

    const [usuario, ong] = await Promise.all([
      this.usuarioRepository.findOne({
        where: { email },
      }),

      this.ongRepository.findOne({
        where: { email },
      }),
    ]);

    // Impede que um mesmo e-mail identifique duas contas.
    if (usuario && ong) {
      throw new ConflictException(
        'Este e-mail está associado a mais de uma conta.',
      );
    }

    let id: string;
    let nome: string;
    let tipo: TipoUsuario;

    if (usuario) {
      if (!usuario.login(dadosLogin.senha)) {
        throw new UnauthorizedException('E-mail ou senha inválidos.');
      }

      id = usuario.id;
      nome = usuario.nome;
      tipo = 'USUARIO';
    } else if (ong) {
      if (!ong.login(dadosLogin.senha)) {
        throw new UnauthorizedException('E-mail ou senha inválidos.');
      }

      id = ong.id;
      nome = ong.nome;
      tipo = 'ONG';
    } else {
      throw new UnauthorizedException('E-mail ou senha inválidos.');
    }

    const payload = {
      sub: id,
      email,
      nome,
      tipo,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      access_token: accessToken,

      usuario: {
        id,
        nome,
        email,
        tipo,
      },
    };
  }
}
