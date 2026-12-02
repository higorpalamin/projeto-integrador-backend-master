import { IsBoolean, IsDate, IsDefined, IsEmail, IsNotEmpty, IsNumber, IsString, MinLength } from 'class-validator';

export class criaUsuarioDTO {

  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsEmail()
  @IsString()
  @IsNotEmpty()
  email: string;

  @MinLength(6)
  @IsString()
  @IsNotEmpty()
  senha: string;

  @IsString()
  @IsNotEmpty()
  confirmarSenha: string

  @IsString()
  @IsNotEmpty()
  cpf: string;

  @IsString()
  @IsNotEmpty()
  dataNascimento: string;

  @IsString()
  @IsNotEmpty()
  telefone: string;

  @IsBoolean()
  @IsNotEmpty()
  @IsDefined()
  isUsuario: boolean;
}