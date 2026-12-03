import {
  IsString,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  MaxLength,
  Length,
  Matches,
} from 'class-validator';

export class criaOngDTO {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nome: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  razaoSocial: string;

  @IsString()
  @IsNotEmpty()
  @Length(14, 14)
  @Matches(/^\d{14}$/)
  cnpj: string;

  @IsEmail()
  @IsNotEmpty()
  @MaxLength(255)
  email: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  senha: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  confirmarSenha: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(15)
  telefone: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  cidade: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  endereco: string;
}
