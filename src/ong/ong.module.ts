import { Module } from '@nestjs/common';

import { ongController } from './ong.controller.js';
import { ongService } from './ong.service.js';
import { ongProviders } from './ong.providers.js';
import { dataBaseModule } from '../database/database.module.js';
import { usuarioProviders } from '../usuario/usuario.providers.js';
import { authModule } from '../auth/auth.module.js';

@Module({
  imports: [dataBaseModule, authModule],
  controllers: [ongController],
  providers: [ongService, ...ongProviders, ...usuarioProviders],
  exports: [ongService],
})
export class ongModule {}
