import { Module } from '@nestjs/common';
import { UsuarioController } from './usuario.controller.js';
import { usuarioService } from './usuario.service.js';
import { usuarioProviders } from './usuario.providers.js';
import { dataBaseModule } from '../database/database.module.js';
import { authModule } from '../auth/auth.module.js';

@Module({
  imports: [dataBaseModule, authModule],
  controllers: [UsuarioController],
  providers: [...usuarioProviders, usuarioService],
})
export class usuarioModule {}
