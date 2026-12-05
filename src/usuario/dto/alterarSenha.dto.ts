import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class alterarSenhaDTO {
  @IsString()
  @IsNotEmpty()
  senhaAtual: string;

  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  novaSenha: string;

  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  confirmarSenha: string;
}
