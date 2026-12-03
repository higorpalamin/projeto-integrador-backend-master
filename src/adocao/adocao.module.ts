import { Module } from '@nestjs/common';

import { adocaoController } from './adocao.controller.js';
import { adocaoService } from './adocao.service.js';
import { adocaoProviders } from './adocao.providers.js';
import { dataBaseModule } from '../database/database.module.js';
import { authModule } from '../auth/auth.module.js';

@Module({
  imports: [dataBaseModule, authModule],
  controllers: [adocaoController],
  providers: [adocaoService, ...adocaoProviders],
  exports: [adocaoService],
})
export class adocaoModule {}
