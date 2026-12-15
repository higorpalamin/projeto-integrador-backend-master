import type { EspecieFiltro, Pet, PorteType } from '../types/pet-type';

const API_URL = 'https://projeto-integrador-backend-kt3v.onrender.com';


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

export interface PerfilUsuario {
  id: string;
  nome: string;
  email: string;
  cpf: string;
  dataNascimento: string;
  telefone: string;
}

export interface AtualizarPerfilPayload {
  nome: string;
  email: string;
  cpf: string;
  dataNascimento: string;
  telefone: string;
}

export interface AlterarSenhaPayload {
  senhaAtual: string;
  novaSenha: string;
  confirmarSenha: string;
}

export interface PerfilOng {
  id: string;
  nome: string;
  razaoSocial: string;
  cnpj: string;
  email: string;
  telefone: string;
  cidade: string;
  endereco: string;
  isOng: boolean;
  dataCriacao: string;
}

export interface AtualizarPerfilOngPayload {
  nome: string;
  razaoSocial: string;
  cnpj: string;
  email: string;
  telefone: string;
  cidade: string;
  endereco: string;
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

export function aplicarMascaraCNPJ(valor: string): string {
  const numeros = valor.replace(/\D/g, '').slice(0, 14);

  let formatado = numeros;

  if (numeros.length > 2) {
    formatado = `${numeros.slice(0, 2)}.${numeros.slice(2)}`;
  }

  if (numeros.length > 5) {
    formatado = `${numeros.slice(0, 2)}.${numeros.slice(2, 5)}.${numeros.slice(5)}`;
  }

  if (numeros.length > 8) {
    formatado = `${numeros.slice(0, 2)}.${numeros.slice(2, 5)}.${numeros.slice(5, 8)}/${numeros.slice(8)}`;
  }

  if (numeros.length > 12) {
    formatado = `${numeros.slice(0, 2)}.${numeros.slice(2, 5)}.${numeros.slice(5, 8)}/${numeros.slice(8, 12)}-${numeros.slice(12)}`;
  }

  return formatado;
}

export function aplicarMascaraTelefone(valor: string): string {
  const numeros = valor.replace(/\D/g, '').slice(0, 11);

  if (numeros.length <= 2) {
    return numeros.length ? `(${numeros}` : '';
  }

  if (numeros.length <= 10) {
    return numeros.replace(
      /^(\d{2})(\d{0,4})(\d{0,4})$/,
      (_, ddd, parte1, parte2) =>
        `(${ddd}) ${parte1}${parte2 ? `-${parte2}` : ''}`,
    );
  }

  return numeros.replace(
    /^(\d{2})(\d{0,5})(\d{0,4})$/,
    (_, ddd, parte1, parte2) =>
      `(${ddd}) ${parte1}${parte2 ? `-${parte2}` : ''}`,
  );
}

export function aplicarMascaraCPF(valor: string): string {
  const numeros = valor.replace(/\D/g, '').slice(0, 11);

  if (numeros.length <= 3) {
    return numeros;
  }

  if (numeros.length <= 6) {
    return `${numeros.slice(0, 3)}.${numeros.slice(3)}`;
  }

  if (numeros.length <= 9) {
    return `${numeros.slice(0, 3)}.${numeros.slice(3, 6)}.${numeros.slice(6)}`;
  }

  return `${numeros.slice(0, 3)}.${numeros.slice(3, 6)}.${numeros.slice(6, 9)}-${numeros.slice(9)}`;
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
        cpf: dados.cpf.replace(/\D/g, ''),
        telefone: dados.telefone.replace(/\D/g, ''),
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
        cnpj: dados.cnpj.replace(/\D/g, ''),
        telefone: dados.telefone.replace(/\D/g, ''),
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

  // CONSULTAR PERFIL DA ONG
  async buscarPerfilOng(token: string): Promise<PerfilOng> {
    const resposta = await fetch(`${API_URL}/ong/perfil`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível carregar o perfil da ONG.');
    }

    return resultado as PerfilOng;
  },

  // ATUALIZAR PERFIL DA ONG
  async atualizarPerfilOng(dados: AtualizarPerfilOngPayload, token: string) {
    const resposta = await fetch(`${API_URL}/ong/perfil`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...dados,
        nome: dados.nome.trim(),
        razaoSocial: dados.razaoSocial.trim(),
        email: dados.email.trim().toLowerCase(),
        cidade: dados.cidade.trim(),
        endereco: dados.endereco.trim(),
      }),
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(
        mensagem || 'Não foi possível atualizar o perfil da ONG.',
      );
    }

    return resultado;
  },

  // ALTERAR SENHA DA ONG
  async alterarSenhaOng(dados: AlterarSenhaPayload, token: string) {
    const resposta = await fetch(`${API_URL}/ong/perfil/senha`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(dados),
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível alterar a senha da ONG.');
    }

    return resultado;
  },

  // CONSULTAR PERFIL COMPLETO
  async buscarPerfil(token: string): Promise<PerfilUsuario> {
    const resposta = await fetch(`${API_URL}/usuario/perfil`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível carregar o perfil.');
    }

    return resultado as PerfilUsuario;
  },

  // ATUALIZAR DADOS PESSOAIS
  async atualizarPerfil(dados: AtualizarPerfilPayload, token: string) {
    const resposta = await fetch(`${API_URL}/usuario/perfil`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...dados,
        nome: dados.nome.trim(),
        email: dados.email.trim().toLowerCase(),
      }),
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível atualizar o perfil.');
    }

    return resultado;
  },

  // ALTERAR SENHA
  async alterarSenha(dados: AlterarSenhaPayload, token: string) {
    const resposta = await fetch(`${API_URL}/usuario/perfil/senha`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(dados),
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível alterar a senha.');
    }

    return resultado;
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

export interface AnimalFormValues {
  nome: string;
  especie: string;
  raca: string;
  sexo: string;
  idade: string;
  isVacinado: string;
  isCastrado: string;
  porte: PorteType;
  cidade: string;
  responsavel: string;
  desc: string;
  image: string;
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

  async cadastrar(
    dados: Omit<PetApi, 'id' | 'status' | 'ong'>,
    token: string,
  ): Promise<void> {
    const resposta = await fetch(`${API_URL}/pet`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(dados),
    });

    const resultado = await resposta.json().catch(() => ({}));

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível cadastrar o animal.');
    }
  },

  async listarPorOng(idOng: string): Promise<Pet[]> {
    const resposta = await fetch(`${API_URL}/pet/ong/${idOng}`);

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(
        mensagem || 'Não foi possível carregar os animais da ONG.',
      );
    }

    const pets = resultado as PetApi[];

    return pets.map((pet) => ({
      id: pet.id,
      title: pet.nome,
      especie: pet.especie,
      raca: pet.raca,
      sexo: pet.sexo,
      status: pet.status,
      idade: pet.idade,
      isVacinado: pet.isVacinado,
      isCastrado: pet.isCastrado,
      porte: pet.porte,
      cidade: pet.cidade,
      responsavel: pet.responsavel,
      idOng: pet.ong?.id ?? idOng,
      desc: pet.desc,
      image: pet.image,
    }));
  },

  async alterar(
    id: string,
    dados: Partial<Omit<PetApi, 'id' | 'status' | 'ong'>>,
    token: string,
  ): Promise<void> {
    const resposta = await fetch(`${API_URL}/pet/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(dados),
    });

    const resultado = await resposta.json().catch(() => ({}));

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível alterar o animal.');
    }
  },

  async excluir(id: string, token: string): Promise<void> {
    const resposta = await fetch(`${API_URL}/pet/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const resultado = await resposta.json().catch(() => ({}));

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível excluir o animal.');
    }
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

export interface AdocaoUsuarioApi {
  id_adocao: string;
  espacoAdequado: boolean;
  passeiosDiarios: boolean;
  filhosMenores: boolean;
  condicoesVeterinarias: boolean;
  justificativa: string;
  dataSolicitacao: string;
  status: 'PENDENTE' | 'APROVADA' | 'RECUSADA';
  pet: {
    id: string;
    nome: string;
    especie: string;
    raca: string;
    idade: string;
    desc: string;
    image: string;
    status: string;
  };
  ong: {
    id: string;
    nome: string;
  };
}

export interface AdocaoRecebidaApi {
  id_adocao: string;
  espacoAdequado: boolean;
  passeiosDiarios: boolean;
  filhosMenores: boolean;
  condicoesVeterinarias: boolean;
  justificativa: string;
  dataSolicitacao: string;
  status: 'PENDENTE' | 'APROVADA' | 'RECUSADA';

  usuario: {
    id: string;
    nome: string;
    email: string;
    telefone: string;
  };

  pet: {
    id: string;
    nome: string;
    especie: string;
    raca: string;
    sexo: string;
    idade: string;
    status: string;
    image: string;
    cidade: string;
  };

  ong: {
    id: string;
    nome: string;
  };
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

  async listarMinhasAdocoes(token: string): Promise<AdocaoUsuarioApi[]> {
    const resposta = await fetch(`${API_URL}/adocao/minhas`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(
        mensagem || 'Não foi possível carregar suas solicitações.',
      );
    }

    return resultado;
  },

  async listarRecebidas(token: string): Promise<AdocaoRecebidaApi[]> {
    const resposta = await fetch(`${API_URL}/adocao/recebidas`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(
        mensagem || 'Não foi possível carregar as solicitações recebidas.',
      );
    }

    return resultado;
  },

  async aprovar(id: string, token: string): Promise<void> {
    const resposta = await fetch(`${API_URL}/adocao/${id}/aprovar`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!resposta.ok) {
      const resultado = await resposta.json();

      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível aprovar a adoção.');
    }
  },

  async recusar(id: string, token: string): Promise<void> {
    const resposta = await fetch(`${API_URL}/adocao/${id}/recusar`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!resposta.ok) {
      const resultado = await resposta.json();

      const mensagem = Array.isArray(resultado.message)
        ? resultado.message.join(', ')
        : resultado.message;

      throw new Error(mensagem || 'Não foi possível recusar a adoção.');
    }
  },
};
