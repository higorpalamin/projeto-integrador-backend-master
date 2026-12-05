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
import { UserRound, LockKeyhole, Bell, ShieldCheck } from 'lucide-react';

import GerenciarAdocoes from '../pages/gerenciar-adocoes';

import Sidebar from '../components/sidebar';
import '../styles/components/configuracoes-conta.css';
import '../styles/components/dashboard.css';
import { authService, type PerfilUsuario } from '../services/api';
import MensagemToast from './mensagem-toast';

function ConfiguracoesConta() {
  const context = useContext(UsuarioLogadoContext);

  const [dados, setDados] = useState({
    nome: '',
    email: '',
    cpf: '',
    dataNascimento: '',
    telefone: '',
    senhaAtual: '',
    novaSenha: '',
    confirmarSenha: '',
    notificacoesEmail: true,
    atualizacoesAdocao: true,
    perfilPublico: false,
  });

  const [perfilOriginal, setPerfilOriginal] = useState<PerfilUsuario | null>(
    null,
  );

  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    async function carregarPerfil() {
      if (!context?.token || context.role !== 'USUARIO') {
        setErro('Esta configuração está disponível para usuários.');
        setCarregando(false);
        return;
      }

      try {
        setCarregando(true);
        setErro('');

        const perfil = await authService.buscarPerfil(context.token);

        setPerfilOriginal(perfil);

        setDados((prev) => ({
          ...prev,
          nome: perfil.nome,
          email: perfil.email,
          cpf: perfil.cpf,
          dataNascimento: perfil.dataNascimento.slice(0, 10),
          telefone: perfil.telefone,
        }));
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

    setDados((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    setMensagem('');
    setErro('');
  }

  async function salvarConfiguracoes(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMensagem('');
    setErro('');

    if (!context?.token || context.role !== 'USUARIO') {
      setErro('Não foi possível identificar sua sessão.');
      return;
    }

    const desejaAlterarSenha =
      Boolean(dados.senhaAtual) ||
      Boolean(dados.novaSenha) ||
      Boolean(dados.confirmarSenha);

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

      // 1. Atualiza os dados pessoais no backend.
      const resultado = await authService.atualizarPerfil(
        {
          nome: dados.nome.trim(),
          email: dados.email.trim(),
          cpf: dados.cpf,
          dataNascimento: dados.dataNascimento,
          telefone: dados.telefone,
        },
        context.token,
      );

      // Atualiza o perfil original com os dados salvos.
      const perfilAtualizado: PerfilUsuario = {
        id: context.id || '',
        nome: dados.nome.trim(),
        email: dados.email.trim().toLowerCase(),
        cpf: dados.cpf,
        dataNascimento: dados.dataNascimento,
        telefone: dados.telefone,
      };

      setPerfilOriginal(perfilAtualizado);

      // 2. Atualiza o contexto e mantém o token da sessão.
      context.setUsuario({
        id: context.id,
        name: perfilAtualizado.nome,
        email: perfilAtualizado.email,
        foto: context.foto,
        role: context.role,
        token: context.token,
      });

      // 3. Altera a senha somente se os campos foram preenchidos.
      if (desejaAlterarSenha) {
        await authService.alterarSenha(
          {
            senhaAtual: dados.senhaAtual,
            novaSenha: dados.novaSenha,
            confirmarSenha: dados.confirmarSenha,
          },
          context.token,
        );
      }

      // Limpa os campos de senha após o processamento.
      setDados((prev) => ({
        ...prev,
        senhaAtual: '',
        novaSenha: '',
        confirmarSenha: '',
      }));

      setMensagem(
        desejaAlterarSenha
          ? 'Perfil e senha atualizados com sucesso!'
          : resultado.message || 'Perfil atualizado com sucesso!',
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
      setDados((prev) => ({
        ...prev,
        nome: perfilOriginal.nome,
        email: perfilOriginal.email,
        cpf: perfilOriginal.cpf,
        dataNascimento: perfilOriginal.dataNascimento.slice(0, 10),
        telefone: perfilOriginal.telefone,
        senhaAtual: '',
        novaSenha: '',
        confirmarSenha: '',
      }));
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

  if (context?.role !== 'USUARIO') {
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
              <h2>Dados pessoais</h2>
              <p>Atualize suas informações de cadastro.</p>
            </div>
          </div>

          <div className="settings-fields">
            <div className="settings-field">
              <label htmlFor="nome">Nome completo</label>
              <input
                id="nome"
                type="text"
                name="nome"
                value={dados.nome}
                onChange={handleChange}
                placeholder="Seu nome completo"
                required
              />
            </div>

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

            <div className="settings-field">
              <label htmlFor="cpf">CPF</label>
              <input
                id="cpf"
                type="text"
                name="cpf"
                value={dados.cpf}
                onChange={handleChange}
                placeholder="Somente números"
                maxLength={11}
                required
              />
            </div>

            <div className="settings-field">
              <label htmlFor="dataNascimento">Data de nascimento</label>
              <input
                id="dataNascimento"
                type="date"
                name="dataNascimento"
                value={dados.dataNascimento}
                onChange={handleChange}
                required
              />
            </div>

            <div className="settings-field">
              <label htmlFor="telefone">Telefone</label>
              <input
                id="telefone"
                type="tel"
                name="telefone"
                value={dados.telefone}
                onChange={handleChange}
                placeholder="(00) 00000-0000"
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

        {/* NOTIFICAÇÕES */}
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <Bell size={21} />
            </div>

            <div>
              <h2>Notificações</h2>
              <p>Escolha quais notificações deseja receber.</p>
            </div>
          </div>

          <div className="settings-options">
            <label className="settings-option">
              <div>
                <strong>Notificações por e-mail</strong>
                <p>Receba atualizações diretamente no seu e-mail.</p>
              </div>

              <input
                type="checkbox"
                name="notificacoesEmail"
                checked={dados.notificacoesEmail}
                onChange={handleChange}
              />
            </label>

            <label className="settings-option">
              <div>
                <strong>Atualizações de adoção</strong>
                <p>
                  Receba informações sobre o andamento das solicitações de
                  adoção.
                </p>
              </div>

              <input
                type="checkbox"
                name="atualizacoesAdocao"
                checked={dados.atualizacoesAdocao}
                onChange={handleChange}
              />
            </label>
          </div>
        </section>

        {/* PRIVACIDADE */}
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <ShieldCheck size={21} />
            </div>

            <div>
              <h2>Privacidade</h2>
              <p>Controle a visibilidade das informações da sua conta.</p>
            </div>
          </div>

          <div className="settings-options">
            <label className="settings-option">
              <div>
                <strong>Perfil público</strong>
                <p>
                  Permitir que suas informações básicas sejam visualizadas por
                  outros usuários.
                </p>
              </div>

              <input
                type="checkbox"
                name="perfilPublico"
                checked={dados.perfilPublico}
                onChange={handleChange}
              />
            </label>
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
