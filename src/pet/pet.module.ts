import { Module } from '@nestjs/common';

import { petController } from './pet.controller.js';
import { petService } from './pet.service.js';
import { petProviders } from './pet.providers.js';

@Module({
  controllers: [petController],
  providers: [petService, ...petProviders],
  exports: [petService],
})
export class petModule {}
