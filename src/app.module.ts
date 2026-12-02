import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { usuarioModule } from './usuario/usuario.module.js';
import { petModule } from './pet/pet.module.js';
import { ongModule } from './ong/ong.module.js';
import { adocaoModule } from './adocao/adocao.module.js';
import { ConfigModule } from '@nestjs/config';
import { authModule } from './auth/auth.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    authModule,
    usuarioModule,
    petModule,
    ongModule,
    adocaoModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
