import {
  IsString,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  MaxLength,
  Length,
  Matches,
} from 'class-validator';

export class alteraOngDTO {
  @IsString()
  @IsOptional()
  @MaxLength(255)
  nome: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  razaosocial: string;

  @IsString()
  @IsOptional()
  @Length(14, 14)
  @Matches(/^\d{14}$/)
  cnpj: string;

  @IsEmail()
  @IsOptional()
  @MaxLength(255)
  email: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  senha: string;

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