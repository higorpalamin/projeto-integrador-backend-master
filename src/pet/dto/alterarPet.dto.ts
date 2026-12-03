import {
  IsString,
  IsBoolean,
  IsNotEmpty,
  IsUrl,
  MaxLength,
  IsOptional,
} from 'class-validator';

export class alterarPetDTO {
  @IsString()
  @IsOptional()
  @MaxLength(255)
  nome: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  especie: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  raca: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  sexo: string;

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
