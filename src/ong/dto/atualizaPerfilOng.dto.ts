import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';
import { IsCnpjValido } from '../validator/cnpj-valido.validator.js';

export class atualizaPerfilOngDTO {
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
  @IsCnpjValido()
  cnpj: string;

  @IsEmail()
  @IsNotEmpty()
  @MaxLength(255)
  email: string;

  @IsString()
  @IsNotEmpty()
  @Length(10, 11)
  @Matches(/^\d{10,11}$/)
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
