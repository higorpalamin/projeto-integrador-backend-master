import { Module } from '@nestjs/common';

import { ongController } from './ong.controller.js';
import { ongService } from './ong.service.js';
import { ongProviders } from './ong.providers.js';
import { dataBaseModule } from '../database/database.module.js';

@Module({
  imports: [dataBaseModule],
  controllers: [ongController],
  providers: [ongService, ...ongProviders],
  exports: [ongService],
})
export class ongModule {}
