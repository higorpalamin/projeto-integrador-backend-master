export type PorteType = "Pequeno" | "Médio" | "Grande";

export type EspecieFiltro = "Todos" | "Canina" | "Felina";

export interface Pet {
  id: string;
  title: string;
  especie: "Canina" | "Felina";
  raca: string;
  sexo: "Macho" | "Fêmea";
  idade: string;
  isVacinado: boolean;
  isCastrado: boolean;
  isVermifugado: boolean;
  porte: PorteType;
  cidade: string;
  estado: string;
  responsavel: string;
  idOng: number;
  desc: string;
  image: string;
}

export type petTesteType = Pet;
