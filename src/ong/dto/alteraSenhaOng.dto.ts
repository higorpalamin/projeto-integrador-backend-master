import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class alteraSenhaOngDTO {
  @IsString()
  @IsNotEmpty()
  senhaAtual: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  novaSenha: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  confirmarSenha: string;
}
