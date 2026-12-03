export interface SolicitacaoAdocao {
  id?: number;
  usuarioId: number;
  animalId: string;
  ongId: number;
  animalNome?: string;
  especie?: string;
  ongNome?: string;
  espacoAdequado: boolean;
  passeiosDiarios: boolean;
  filhosMenores: boolean;
  condicoesVeterinarias: boolean;
  justificativa: string;
  dataSolicitacao: string;
  status?: "Em análise" | "Aprovada" | "Recusada" | "Cancelada";
  descricao?: string;
}
