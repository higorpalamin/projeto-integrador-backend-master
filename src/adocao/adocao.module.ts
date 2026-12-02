import { Module } from '@nestjs/common';

import { adocaoController } from './adocao.controller.js';
import { adocaoService } from './adocao.service.js';
import { adocaoProviders } from './adocao.providers.js';

@Module({
  controllers: [adocaoController],
  providers: [adocaoService, ...adocaoProviders],
  exports: [adocaoService],
})
export class adocaoModule {}
