import {
  IsString,
  IsBoolean,
  IsNotEmpty,
  IsUrl,
  MaxLength,
  IsEnum,
} from 'class-validator';
import { EspeciePet, SexoPet } from '../pet.entity.js';

export class criarPetDTO {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nome: string;

  @IsNotEmpty()
  @IsEnum(EspeciePet, {
    message: 'A espécie deve ser Canina ou Felina.',
  })
  especie: EspeciePet;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  raca: string;

  @IsNotEmpty()
  @IsEnum(SexoPet, {
    message: 'O sexo deve ser Macho ou Fêmea.',
  })
  sexo: SexoPet;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  idade: string;

  @IsBoolean()
  isVacinado: boolean;

  @IsBoolean()
  isCastrado: boolean;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  porte: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  cidade: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  responsavel: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  desc: string;

  @IsUrl()
  @IsNotEmpty()
  image: string;
}
