import { Module } from '@nestjs/common';

import { petController } from './pet.controller.js';
import { petService } from './pet.service.js';
import { petProviders } from './pet.providers.js';
import { dataBaseModule } from '../database/database.module.js';
import { authModule } from '../auth/auth.module.js';

@Module({
  imports: [dataBaseModule, authModule],
  controllers: [petController],
  providers: [petService, ...petProviders],
  exports: [petService],
})
export class petModule {}
