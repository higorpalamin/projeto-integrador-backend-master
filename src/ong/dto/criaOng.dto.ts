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
  razaosocial: string;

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

  @IsOptional()
  @IsString()
  @MaxLength(255)
  telefone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  cidade?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  endereco?: string;
}
