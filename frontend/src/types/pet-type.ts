export type PorteType = 'Pequeno' | 'Médio' | 'Grande';

export type EspecieFiltro = 'Todos' | 'Canina' | 'Felina';

export interface Pet {
  id: string;
  title: string;
  especie: string;
  raca: string;
  sexo: string;
  idade: string;
  isVacinado: boolean;
  isCastrado: boolean;
  porte: PorteType;
  cidade: string;
  responsavel: string;
  idOng: string;
  desc: string;
  image: string;
}

export type petTesteType = Pet;
