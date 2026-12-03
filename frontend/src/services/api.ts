import { petsMock } from '../data/pets';
import { usuarios as usuariosIniciais } from '../data/usuarios';
import type { SolicitacaoAdocao } from '../types/adocao';
import type { EspecieFiltro, Pet } from '../types/pet-type';
import type { Usuario } from '../types/usuario';

const STORAGE_KEYS = {
  usuarios: 'salve_uma_pata_usuarios',
  adocoes: 'salve_uma_pata_adocoes',
};

const API_URL = 'http://localhost:3000';

interface LoginResponse {
  access_token: string;
  usuario: {
    id: string;
    nome: string;
    email: string;
    tipo: 'USUARIO' | 'ONG';
  };
}
interface CadastroUsuarioPayload {
  nome: string;
  email: string;
  senha: string;
  confirmarSenha: string;
  cpf: string;
  dataNascimento: string;
  telefone: string;
}

interface CadastroOngPayload {
  nome: string;
  razaoSocial: string;
  cnpj: string;
  email: string;
  senha: string;
  confirmarSenha: string;
  telefone: string;
  cidade: string;
  endereco: string;
}

interface CadastroOngResponse {
  id: string;
  nome: string;
  razaoSocial: string;
  cnpj: string;
  email: string;
}

interface CadastroUsuarioResponse {
  id: string;
  message: string;
}
export const authService = {
  async cadastrarUsuario(
    dados: CadastroUsuarioPayload,
  ): Promise<CadastroUsuarioResponse> {
    const resposta = await fetch(`${API_URL}/usuario/cadastro`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...dados,
        email: dados.email.trim().toLowerCase(),
      }),
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível realizar o cadastro.');
    }

    return resultado as CadastroUsuarioResponse;
  },

  async cadastrarOng(dados: CadastroOngPayload): Promise<CadastroOngResponse> {
    const resposta = await fetch(`${API_URL}/ong/cadastro`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...dados,
        email: dados.email.trim().toLowerCase(),
      }),
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível realizar o cadastro.');
    }

    return resultado as CadastroOngResponse;
  },

  async login(email: string, senha: string): Promise<LoginResponse> {
    const resposta = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        senha,
      }),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(dados.message)
        ? dados.message.join(', ')
        : dados.message;

      throw new Error(mensagem || 'Não foi possível realizar o login.');
    }

    return dados as LoginResponse;
  },

  async perfil(token: string) {
    const resposta = await fetch(`${API_URL}/auth/perfil`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!resposta.ok) {
      throw new Error('Sessão inválida ou expirada.');
    }

    return resposta.json() as Promise<{
      id: string;
      email: string;
      nome: string;
      tipo: 'USUARIO' | 'ONG';
    }>;
  },
};

function lerStorage<T>(chave: string, fallback: T): T {
  try {
    const bruto = localStorage.getItem(chave);
    if (!bruto) return fallback;
    return JSON.parse(bruto) as T;
  } catch {
    return fallback;
  }
}

function salvarStorage<T>(chave: string, valor: T): void {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // Ignora falhas de armazenamento (ex.: modo privado restrito)
  }
}

function obterUsuarios(): Usuario[] {
  const salvos = lerStorage<Usuario[]>(STORAGE_KEYS.usuarios, []);
  if (salvos.length === 0) {
    return usuariosIniciais;
  }
  const idsIniciais = new Set(usuariosIniciais.map((u) => u.id));
  const extras = salvos.filter((u) => !idsIniciais.has(u.id));
  return [...usuariosIniciais, ...extras];
}

export interface FiltrosPet {
  termo?: string;
  regiao?: string;
  especie?: EspecieFiltro;
}

export const petsService = {
  listar(): Pet[] {
    return petsMock;
  },

  buscarPorId(id?: string): Pet | undefined {
    if (!id) return undefined;
    return petsMock.find((pet) => pet.id === id);
  },

  filtrar(filtros: FiltrosPet): Pet[] {
    const termo = filtros.termo?.trim().toLowerCase() ?? '';
    const regiao = filtros.regiao?.trim().toLowerCase() ?? '';
    const especie = filtros.especie ?? 'Todos';

    return petsMock.filter((pet) => {
      const matchTermo =
        !termo ||
        pet.title.toLowerCase().includes(termo) ||
        pet.raca.toLowerCase().includes(termo) ||
        pet.especie.toLowerCase().includes(termo);

      const matchRegiao =
        !regiao ||
        pet.cidade.toLowerCase().includes(regiao) ||
        pet.estado.toLowerCase().includes(regiao);

      const matchEspecie = especie === 'Todos' || pet.especie === especie;

      return matchTermo && matchRegiao && matchEspecie;
    });
  },
};

export interface SolicitacaoLocalItem {
  id: number;
  usuarioId?: number;
  animal: string;
  especie: string;
  ong: string;
  data: string;
  status: 'Em análise' | 'Aprovada' | 'Recusada' | 'Cancelada';
  descricao: string;
}

const solicitacoesIniciais: SolicitacaoLocalItem[] = [
  {
    id: 1,
    animal: 'Thor',
    especie: 'Cachorro',
    ong: 'Patinhas Felizes',
    data: '20/10/2026',
    status: 'Em análise',
    descricao: 'Cachorro dócil, brincalhão e muito carinhoso.',
  },
  {
    id: 2,
    animal: 'Luna',
    especie: 'Gato',
    ong: 'Instituto Vida Animal',
    data: '18/10/2026',
    status: 'Aprovada',
    descricao: 'Gatinha tranquila, gosta de carinho e companhia.',
  },
  {
    id: 3,
    animal: 'Mel',
    especie: 'Cachorro',
    ong: 'Adote SP',
    data: '15/10/2026',
    status: 'Recusada',
    descricao: 'Cachorra de pequeno porte, muito amigável.',
  },
];

export const adocoesService = {
  listarSolicitacoesUsuario(usuarioId?: number | null): SolicitacaoLocalItem[] {
    const salvas = lerStorage<SolicitacaoLocalItem[] | null>(
      STORAGE_KEYS.adocoes,
      null,
    );
    if (!salvas) {
      return solicitacoesIniciais;
    }
    if (!usuarioId) return salvas;
    return salvas.filter(
      (item) => item.usuarioId === undefined || item.usuarioId === usuarioId,
    );
  },

  salvarSolicitacoesUsuario(lista: SolicitacaoLocalItem[]): void {
    salvarStorage(STORAGE_KEYS.adocoes, lista);
  },

  async criarSolicitacao(
    solicitacao: SolicitacaoAdocao,
  ): Promise<SolicitacaoLocalItem> {
    // Camada local provisória até integração com backend:
    // fetch("http://localhost:3000/api/adocoes", { method: "POST", ... })
    const atuais = lerStorage<SolicitacaoLocalItem[]>(
      STORAGE_KEYS.adocoes,
      solicitacoesIniciais,
    );

    const novoRegistro: SolicitacaoLocalItem = {
      id: Date.now(),
      usuarioId: solicitacao.usuarioId,
      animal: solicitacao.animalNome || `Pet #${solicitacao.animalId}`,
      especie:
        solicitacao.especie === 'Felina'
          ? 'Gato'
          : solicitacao.especie === 'Canina'
            ? 'Cachorro'
            : solicitacao.especie || 'Não informada',
      ong: solicitacao.ongNome || 'ONG Responsável',
      data: new Date(solicitacao.dataSolicitacao).toLocaleDateString('pt-BR'),
      status: 'Em análise',
      descricao: solicitacao.justificativa,
    };

    const atualizadas = [novoRegistro, ...atuais];
    salvarStorage(STORAGE_KEYS.adocoes, atualizadas);
    return novoRegistro;
  },
};
