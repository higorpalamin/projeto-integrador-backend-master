import {
  IsString,
  IsBoolean,
  IsNotEmpty,
  IsUrl,
  MaxLength,
  IsOptional,
  IsEnum,
} from 'class-validator';
import { EspeciePet, SexoPet } from '../pet.entity.js';

export class alterarPetDTO {
  @IsString()
  @IsOptional()
  @MaxLength(255)
  nome: string;

  @IsOptional()
  @IsEnum(EspeciePet, {
    message: 'A espécie deve ser Canina ou Felina.',
  })
  especie: EspeciePet;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  raca: string;

  @IsOptional()
  @IsEnum(SexoPet, {
    message: 'O sexo deve ser Macho ou Fêmea.',
  })
  sexo: SexoPet;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  idade: string;

  @IsBoolean()
  @IsOptional()
  isVacinado: boolean;

  @IsBoolean()
  @IsOptional()
  isCastrado: boolean;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  porte: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  cidade: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  responsavel: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  desc: string;

  @IsUrl()
  @IsOptional()
  image: string;
}
