import {
  useContext,
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import IndicadoresDashboard from '../components/indicadores-dashboard';
import { useLocation } from 'react-router-dom';
import MeusAnimais from '../pages/meus-animais';
import SolicitacoesOng from '../pages/solicitacoes-ong';
import { UsuarioLogadoContext } from '../contexts/authContext';
import GerenciarAnimais from '../pages/gerenciar-animais';
import GerenciarOngs from '../pages/gerenciar-ongs';
import GerenciarUsuarios from '../pages/gerenciar-usuarios';
import RelatoriosAdmin from '../components/relatorios-admin';
import { UserRound, LockKeyhole } from 'lucide-react';

import GerenciarAdocoes from '../pages/gerenciar-adocoes';

import Sidebar from '../components/sidebar';
import '../styles/components/configuracoes-conta.css';
import '../styles/components/dashboard.css';
import {
  aplicarMascaraCPF,
  authService,
  type PerfilUsuario,
} from '../services/api';
import MensagemToast from './mensagem-toast';
import type { AlterarSenhaPayload, PerfilOng } from '../services/api';
import { aplicarMascaraCNPJ, aplicarMascaraTelefone } from '../services/api';

function ConfiguracoesConta() {
  const context = useContext(UsuarioLogadoContext);

  const [dados, setDados] = useState({
    nome: '',
    email: '',

    // Dados do usuário
    cpf: '',
    dataNascimento: '',

    // Dados da ONG
    razaoSocial: '',
    cnpj: '',
    cidade: '',
    endereco: '',

    telefone: '',

    // Segurança
    senhaAtual: '',
    novaSenha: '',
    confirmarSenha: '',
  });

  const [perfilOriginal, setPerfilOriginal] = useState<
    PerfilUsuario | PerfilOng | null
  >(null);

  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    async function carregarPerfil() {
      if (!context?.token || !context.role) {
        setErro('Não foi possível identificar sua sessão.');
        setCarregando(false);
        return;
      }

      try {
        setCarregando(true);
        setErro('');

        if (context.role === 'USUARIO') {
          const perfil = await authService.buscarPerfil(context.token);

          setPerfilOriginal(perfil);

          setDados((prev) => ({
            ...prev,
            nome: perfil.nome,
            email: perfil.email,
            cpf: aplicarMascaraCPF(perfil.cpf),
            dataNascimento: perfil.dataNascimento.slice(0, 10),
            telefone: aplicarMascaraTelefone(perfil.telefone),
          }));
        } else if (context.role === 'ONG') {
          const perfil = await authService.buscarPerfilOng(context.token);

          setPerfilOriginal(perfil);

          setDados((prev) => ({
            ...prev,
            nome: perfil.nome,
            email: perfil.email,
            razaoSocial: perfil.razaoSocial,
            cnpj: aplicarMascaraCNPJ(perfil.cnpj),
            telefone: aplicarMascaraTelefone(perfil.telefone),
            cidade: perfil.cidade,
            endereco: perfil.endereco,
          }));
        } else {
          setErro('Tipo de conta não reconhecido.');
        }
      } catch (error) {
        setErro(
          error instanceof Error
            ? error.message
            : 'Não foi possível carregar seu perfil.',
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarPerfil();
  }, [context?.token, context?.role]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;

    let valorFormatado = value;

    if (name === 'telefone') {
      valorFormatado = aplicarMascaraTelefone(value);
    }

    if (context?.role === 'ONG' && name === 'cnpj') {
      valorFormatado = aplicarMascaraCNPJ(value);
    }

    if (context?.role === 'USUARIO' && name === 'cpf') {
      valorFormatado = aplicarMascaraCPF(value);
    }

    setDados((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : valorFormatado,
    }));

    setMensagem('');
    setErro('');
  }

  async function salvarConfiguracoes(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMensagem('');
    setErro('');

    if (!context?.token || !context.role) {
      setErro('Não foi possível identificar sua sessão.');
      return;
    }

    const desejaAlterarSenha =
      Boolean(dados.senhaAtual) ||
      Boolean(dados.novaSenha) ||
      Boolean(dados.confirmarSenha);

    // VALIDAÇÕES DA SENHA
    if (desejaAlterarSenha) {
      if (!dados.senhaAtual) {
        setErro('Informe sua senha atual para alterá-la.');
        return;
      }

      if (!dados.novaSenha || !dados.confirmarSenha) {
        setErro('Preencha os dois campos da nova senha.');
        return;
      }

      if (dados.novaSenha !== dados.confirmarSenha) {
        setErro('As novas senhas não coincidem.');
        return;
      }

      if (dados.novaSenha.length < 6) {
        setErro('A nova senha deve ter pelo menos 6 caracteres.');
        return;
      }
    }

    try {
      setSalvando(true);

      let nomeAtualizado = dados.nome.trim();
      let emailAtualizado = dados.email.trim().toLowerCase();
      let mensagemSucesso = 'Perfil atualizado com sucesso!';

      // 1. ATUALIZAÇÃO DO PERFIL DO USUÁRIO
      if (context.role === 'USUARIO') {
        const resultado = await authService.atualizarPerfil(
          {
            nome: nomeAtualizado,
            email: emailAtualizado,
            cpf: dados.cpf.replace(/\D/g, ''),
            dataNascimento: dados.dataNascimento,
            telefone: dados.telefone,
          },
          context.token,
        );

        const perfilAtualizado: PerfilUsuario = {
          id: context.id || '',
          nome: nomeAtualizado,
          email: emailAtualizado,
          cpf: dados.cpf.replace(/\D/g, ''),
          dataNascimento: dados.dataNascimento,
          telefone: dados.telefone,
        };

        setPerfilOriginal(perfilAtualizado);

        mensagemSucesso = resultado.message || mensagemSucesso;
      }

      // 2. ATUALIZAÇÃO DO PERFIL DA ONG
      else if (context.role === 'ONG') {
        const resultado = await authService.atualizarPerfilOng(
          {
            nome: nomeAtualizado,
            email: emailAtualizado,
            razaoSocial: dados.razaoSocial,
            cnpj: dados.cnpj.replace(/\D/g, ''),
            telefone: dados.telefone.replace(/\D/g, ''),
            cidade: dados.cidade,
            endereco: dados.endereco,
          },
          context.token,
        );

        const perfilAtualizado: PerfilOng = {
          id: context.id || '',
          nome: nomeAtualizado,
          email: emailAtualizado,
          razaoSocial: dados.razaoSocial,
          cnpj: dados.cnpj.replace(/\D/g, ''),
          telefone: dados.telefone.replace(/\D/g, ''),
          cidade: dados.cidade,
          endereco: dados.endereco,
          isOng: true,
          dataCriacao: (perfilOriginal as PerfilOng | null)?.dataCriacao || '',
        };

        setPerfilOriginal(perfilAtualizado);

        mensagemSucesso = resultado.message || mensagemSucesso;
      }

      // 3. ATUALIZA O CONTEXTO DE AUTENTICAÇÃO
      context.setUsuario({
        id: context.id,
        name: nomeAtualizado,
        email: emailAtualizado,
        foto: context.foto,
        role: context.role,
        token: context.token,
      });

      // 4. ALTERAÇÃO DE SENHA
      if (desejaAlterarSenha) {
        const dadosSenha: AlterarSenhaPayload = {
          senhaAtual: dados.senhaAtual,
          novaSenha: dados.novaSenha,
          confirmarSenha: dados.confirmarSenha,
        };

        if (context.role === 'USUARIO') {
          await authService.alterarSenha(dadosSenha, context.token);
        } else if (context.role === 'ONG') {
          await authService.alterarSenhaOng(dadosSenha, context.token);
        }
      }

      // 5. LIMPA OS CAMPOS DE SENHA
      setDados((prev) => ({
        ...prev,
        senhaAtual: '',
        novaSenha: '',
        confirmarSenha: '',
      }));

      setMensagem(
        desejaAlterarSenha
          ? 'Perfil e senha atualizados com sucesso!'
          : mensagemSucesso,
      );
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível salvar as configurações.',
      );
    } finally {
      setSalvando(false);
    }
  }

  function cancelarAlteracoes() {
    if (perfilOriginal) {
      if (context?.role === 'USUARIO') {
        const perfil = perfilOriginal as PerfilUsuario;

        setDados((prev) => ({
          ...prev,
          nome: perfil.nome,
          email: perfil.email,
          cpf: dados.cpf.replace(/\D/g, ''),
          dataNascimento: perfil.dataNascimento.slice(0, 10),
          telefone: perfil.telefone,
          senhaAtual: '',
          novaSenha: '',
          confirmarSenha: '',
        }));
      } else if (context?.role === 'ONG') {
        const perfil = perfilOriginal as PerfilOng;

        setDados((prev) => ({
          ...prev,
          nome: perfil.nome,
          email: perfil.email,
          razaoSocial: perfil.razaoSocial,
          cnpj: aplicarMascaraCNPJ(perfil.cnpj),
          telefone: aplicarMascaraTelefone(perfil.telefone),
          cidade: perfil.cidade,
          endereco: perfil.endereco,
          senhaAtual: '',
          novaSenha: '',
          confirmarSenha: '',
        }));
      }
    }

    setMensagem('');
    setErro('');
  }

  if (carregando) {
    return (
      <section className="settings-page">
        <p>Carregando suas configurações...</p>
      </section>
    );
  }

  if (context?.role !== 'USUARIO' && context?.role !== 'ONG') {
    return (
      <section className="settings-page">
        <MensagemToast
          mensagem={erro}
          tipo="erro"
          onFechar={() => setErro('')}
        />
      </section>
    );
  }

  return (
    <section className="settings-page">
      <header className="settings-header">
        <div>
          <span className="settings-eyebrow">MINHA CONTA</span>
          <h1>Configurações</h1>
          <p>
            Gerencie seus dados pessoais, segurança e preferências da sua conta.
          </p>
        </div>
      </header>

      <form onSubmit={salvarConfiguracoes}>
        {/* DADOS PESSOAIS */}
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <UserRound size={21} />
            </div>

            <div>
              <h2>
                {context?.role === 'ONG'
                  ? 'Dados da organização'
                  : 'Dados pessoais'}
              </h2>
              <p>
                {context?.role === 'ONG'
                  ? 'Atualize as informações cadastrais da sua ONG.'
                  : 'Atualize suas informações de cadastro.'}
              </p>
            </div>
          </div>

          <div className="settings-fields">
            {/* NOME */}
            <div className="settings-field">
              <label htmlFor="nome">
                {context?.role === 'ONG' ? 'Nome da ONG' : 'Nome completo'}
              </label>
              <input
                id="nome"
                type="text"
                name="nome"
                value={dados.nome}
                onChange={handleChange}
                placeholder={
                  context?.role === 'ONG'
                    ? 'Nome da organização'
                    : 'Seu nome completo'
                }
                required
              />
            </div>

            {/* E-MAIL */}
            <div className="settings-field">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                name="email"
                value={dados.email}
                onChange={handleChange}
                placeholder="seuemail@email.com"
                required
              />
            </div>

            {/* CAMPOS EXCLUSIVOS DO USUÁRIO */}
            {context?.role === 'USUARIO' && (
              <>
                <div className="settings-field">
                  <label htmlFor="cpf">CPF</label>
                  <input
                    id="cpf"
                    type="text"
                    name="cpf"
                    value={dados.cpf}
                    onChange={handleChange}
                    placeholder="000.000.000-00"
                    maxLength={14}
                    inputMode="numeric"
                    required
                  />
                </div>

                <div className="settings-field">
                  <label htmlFor="dataNascimento">Data de nascimento</label>
                  <input
                    id="dataNascimento"
                    type="date"
                    name="dataNascimento"
                    className="settings-date-input"
                    value={dados.dataNascimento}
                    onChange={handleChange}
                    required
                  />
                </div>
              </>
            )}

            {/* CAMPOS EXCLUSIVOS DA ONG */}
            {context?.role === 'ONG' && (
              <>
                <div className="settings-field">
                  <label htmlFor="razaoSocial">Razão social</label>
                  <input
                    id="razaoSocial"
                    type="text"
                    name="razaoSocial"
                    value={dados.razaoSocial}
                    onChange={handleChange}
                    placeholder="Razão social da ONG"
                    required
                  />
                </div>

                <div className="settings-field">
                  <label htmlFor="cnpj">CNPJ</label>
                  <input
                    id="cnpj"
                    type="text"
                    name="cnpj"
                    value={dados.cnpj}
                    onChange={handleChange}
                    placeholder="00.000.000/0000-00"
                    maxLength={18}
                    inputMode="numeric"
                    required
                  />
                </div>

                <div className="settings-field">
                  <label htmlFor="cidade">Cidade</label>
                  <input
                    id="cidade"
                    type="text"
                    name="cidade"
                    value={dados.cidade}
                    onChange={handleChange}
                    placeholder="Cidade da ONG"
                    required
                  />
                </div>

                <div className="settings-field">
                  <label htmlFor="endereco">Endereço</label>
                  <input
                    id="endereco"
                    type="text"
                    name="endereco"
                    value={dados.endereco}
                    onChange={handleChange}
                    placeholder="Endereço completo"
                    required
                  />
                </div>
              </>
            )}

            {/* TELEFONE - COMPARTILHADO */}
            {/* TELEFONE - COMPARTILHADO */}
            <div className="settings-field">
              <label htmlFor="telefone">Telefone</label>

              <input
                id="telefone"
                type="tel"
                name="telefone"
                value={dados.telefone}
                onChange={handleChange}
                placeholder={
                  context?.role === 'ONG' ? '(00) 00000-0000' : 'Telefone'
                }
                maxLength={context?.role === 'ONG' ? 15 : undefined}
                inputMode={context?.role === 'ONG' ? 'numeric' : undefined}
                required
              />
            </div>
          </div>
        </section>

        {/* SEGURANÇA */}
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <LockKeyhole size={21} />
            </div>

            <div>
              <h2>Segurança da conta</h2>
              <p>Altere sua senha para manter sua conta protegida.</p>
            </div>
          </div>

          <div className="settings-fields">
            <div className="settings-field">
              <label htmlFor="senhaAtual">Senha atual</label>
              <input
                id="senhaAtual"
                type="password"
                name="senhaAtual"
                value={dados.senhaAtual}
                onChange={handleChange}
                placeholder="Digite sua senha atual"
              />
            </div>

            <div className="settings-field">
              <label htmlFor="novaSenha">Nova senha</label>
              <input
                id="novaSenha"
                type="password"
                name="novaSenha"
                value={dados.novaSenha}
                onChange={handleChange}
                placeholder="Digite a nova senha"
              />
            </div>

            <div className="settings-field">
              <label htmlFor="confirmarSenha">Confirmar nova senha</label>
              <input
                id="confirmarSenha"
                type="password"
                name="confirmarSenha"
                value={dados.confirmarSenha}
                onChange={handleChange}
                placeholder="Confirme sua nova senha"
              />
            </div>
          </div>
        </section>

        {/* MENSAGENS */}
        <div className="mensagens-container">
          <MensagemToast
            mensagem={mensagem}
            tipo="sucesso"
            onFechar={() => setMensagem('')}
          />

          <MensagemToast
            mensagem={erro}
            tipo="erro"
            onFechar={() => setErro('')}
          />
        </div>

        {/* AÇÕES */}
        <div className="settings-actions">
          <button
            type="button"
            className="settings-cancel-button"
            onClick={cancelarAlteracoes}
            disabled={salvando}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="settings-save-button"
            disabled={salvando}
          >
            {salvando ? 'Salvando...' : 'Salvar alterações'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default function Dashboard() {
  const location = useLocation();
  const [navSelection, setNavSelection] = useState<{
    key: string;
    item: string;
  } | null>(null);

  const context = useContext(UsuarioLogadoContext);
  const role = context?.role;

  const locationState = location.state as { activeItem?: string } | null;
  const activeItem =
    navSelection?.key === location.key
      ? navSelection.item
      : (locationState?.activeItem ?? 'Painel Dashboard');

  function handleNavigate(item: string) {
    setNavSelection({ key: location.key, item });
  }

  if (!role) {
    return <p>Perfil de usuário não identificado.</p>;
  }

  return (
    <div className="app-body">
      <Sidebar activeItem={activeItem} onNavigate={handleNavigate} />

      <main className="dashboard-main">
        {/* DASHBOARD PRINCIPAL */}
        {activeItem === 'Painel Dashboard' && (
          <>
            <section className="welcome-banner">
              <h1>
                {role === 'ADM'
                  ? 'Bem-vindo ao Painel Administrativo!'
                  : role === 'ONG'
                    ? 'Bem-vindo ao Painel da ONG!'
                    : 'Bem-vindo ao seu Painel!'}
              </h1>

              <p>Acompanhe os principais indicadores da sua conta.</p>
            </section>

            <IndicadoresDashboard role={role} />
          </>
        )}

        {/* PÁGINAS DO ADMINISTRADOR */}
        {activeItem === 'Gerenciar Animais' && role === 'ADM' && (
          <GerenciarAnimais />
        )}

        {activeItem === 'Gerenciar ONGs' && role === 'ADM' && <GerenciarOngs />}

        {activeItem === 'Gerenciar Usuários' && role === 'ADM' && (
          <GerenciarUsuarios />
        )}

        {activeItem === 'Relatórios' && role === 'ADM' && <RelatoriosAdmin />}

        {/* PÁGINAS DA ONG */}
        {role === 'ONG' && activeItem === 'Meus animais' && <MeusAnimais />}

        {role === 'ONG' && activeItem === 'Solicitações' && <SolicitacoesOng />}

        {/* MINHAS ADOÇÕES */}
        {activeItem === 'Minhas adoções' && role === 'USUARIO' && (
          <GerenciarAdocoes />
        )}

        {/* CONFIGURAÇÕES */}
        {activeItem === 'Configurações' && <ConfiguracoesConta />}
      </main>
    </div>
  );
}
