import { Module } from '@nestjs/common';
import { dataBaseProviders } from './database.providers.js';

@Module({
  providers: [...dataBaseProviders],
  exports: [...dataBaseProviders],
})
export class dataBaseModule {}
