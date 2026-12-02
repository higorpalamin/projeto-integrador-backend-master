import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';

import { authService } from './auth.service.js';
import { loginDTO } from './dto/login.dto.js';
import { jwtAuthGuard } from './jwt-auth.guard.js';

@Controller('/auth')
export class authController {
  constructor(private readonly authService: authService) {}

  @Post('/login')
  login(@Body() dadosLogin: loginDTO) {
    return this.authService.login(dadosLogin);
  }

  @UseGuards(jwtAuthGuard)
  @Get('/perfil')
  retornarPerfil(@Request() req: any) {
    return req.user;
  }
}
