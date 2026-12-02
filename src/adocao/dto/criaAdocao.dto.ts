import {
  IsBoolean,
  IsNotEmpty,
  IsString,
  MaxLength,
  IsUUID,
} from 'class-validator';

export class criaAdocaoDTO {
  @IsUUID()
  idUsuario: string;

  @IsUUID()
  idPet: string;

  @IsBoolean()
  espacoAdequado: boolean;

  @IsBoolean()
  passeiosDiarios: boolean;

  @IsBoolean()
  filhosMenores: boolean;

  @IsBoolean()
  condicoesVeterinarias: boolean;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  justificativa: string;
}
