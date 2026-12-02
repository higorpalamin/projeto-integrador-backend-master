import {
  IsString,
  IsBoolean,
  IsNotEmpty,
  IsUrl,
  MaxLength,
} from 'class-validator';

export class criarPetDTO {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nome: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  especie: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  raca: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  sexo: string;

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
