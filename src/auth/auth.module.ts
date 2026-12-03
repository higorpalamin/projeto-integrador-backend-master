import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { usuarioProviders } from '../usuario/usuario.providers.js';
import { ongProviders } from '../ong/ong.providers.js';

import { authService } from './auth.service.js';
import { authController } from './auth.controller.js';
import { jwtAuthGuard } from './jwt-auth.guard.js';
import { dataBaseModule } from '../database/database.module.js';

@Module({
  imports: [
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: '1d',
        },
      }),
    }),
    dataBaseModule,
  ],

  controllers: [authController],

  providers: [authService, jwtAuthGuard, ...usuarioProviders, ...ongProviders],

  exports: [authService, jwtAuthGuard, JwtModule],
})
export class authModule {}
