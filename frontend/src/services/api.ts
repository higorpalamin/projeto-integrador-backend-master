import type { EspecieFiltro, Pet, PorteType } from '../types/pet-type';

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

export interface FiltrosPet {
  termo?: string;
  regiao?: string;
  especie?: EspecieFiltro;
}

interface PetApi {
  id: string;
  nome: string;
  especie: string;
  raca: string;
  sexo: string;
  idade: string;
  status: string;
  isVacinado: boolean;
  isCastrado: boolean;
  porte: PorteType;
  cidade: string;
  responsavel: string;
  desc: string;
  image: string;
  ong?: {
    id: string;
    nome: string;
  };
}

export const petsService = {
  async listar(): Promise<Pet[]> {
    const resposta = await fetch(`${API_URL}/pet`);

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível carregar os animais.');
    }

    const pets = resultado as PetApi[];

    return pets.map((pet) => ({
      id: pet.id,
      title: pet.nome,
      especie: pet.especie,
      raca: pet.raca,
      sexo: pet.sexo,
      idade: pet.idade,
      isVacinado: pet.isVacinado,
      isCastrado: pet.isCastrado,
      porte: pet.porte,
      cidade: pet.cidade,
      responsavel: pet.responsavel,
      idOng: pet.ong?.id ?? '',
      desc: pet.desc,
      image: pet.image,
    }));
  },

  async buscarPorId(id: string): Promise<Pet> {
    const resposta = await fetch(`${API_URL}/pet/${id}`);

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível localizar o animal.');
    }

    const pet = resultado as PetApi;

    return {
      id: pet.id,
      title: pet.nome,
      especie: pet.especie,
      raca: pet.raca,
      sexo: pet.sexo,
      idade: pet.idade,
      isVacinado: pet.isVacinado,
      isCastrado: pet.isCastrado,
      porte: pet.porte,
      cidade: pet.cidade,
      responsavel: pet.responsavel,
      idOng: pet.ong?.id ?? '',
      desc: pet.desc,
      image: pet.image,
    };
  },

  filtrar(pets: Pet[], filtros: FiltrosPet): Pet[] {
    const termo = filtros.termo?.trim().toLowerCase() ?? '';
    const regiao = filtros.regiao?.trim().toLowerCase() ?? '';
    const especie = filtros.especie ?? 'Todos';

    return pets.filter((pet) => {
      const matchTermo =
        !termo ||
        pet.title.toLowerCase().includes(termo) ||
        pet.raca.toLowerCase().includes(termo) ||
        pet.especie.toLowerCase().includes(termo);

      const matchRegiao = !regiao || pet.cidade.toLowerCase().includes(regiao);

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

export interface SolicitacaoAdocao {
  idPet: string;
  espacoAdequado: boolean;
  passeiosDiarios: boolean;
  filhosMenores: boolean;
  condicoesVeterinarias: boolean;
  justificativa: string;
}

export const adocoesService = {
  async criarSolicitacao(solicitacao: SolicitacaoAdocao, token: string) {
    const resposta = await fetch(`${API_URL}/adocao`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(solicitacao),
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(
        mensagem || 'Não foi possível enviar a solicitação de adoção.',
      );
    }

    return resultado;
  },
};
