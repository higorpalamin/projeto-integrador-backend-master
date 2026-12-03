import { useContext, useState, type ChangeEvent, type FormEvent } from "react";
import IndicadoresDashboard from "../components/indicadores-dashboard";
import { useLocation } from "react-router-dom";
import MeusAnimais from "../pages/meus-animais";
import SolicitacoesOng from "../pages/solicitacoes-ong";
import AdocoesOng from "../pages/adocoes-ong";
import { UsuarioLogadoContext } from "../contexts/authContext";
import GerenciarAnimais from "../pages/gerenciar-animais";
import GerenciarOngs from "../pages/gerenciar-ongs";
import GerenciarUsuarios from "../pages/gerenciar-usuarios";
import RelatoriosAdmin from "../components/relatorios-admin";
import { UserRound, LockKeyhole, Bell, ShieldCheck } from "lucide-react";

import GerenciarAdocoes from "../pages/gerenciar-adocoes";

import Sidebar from "../components/sidebar";
import "../styles/components/configuracoes-conta.css";
import "../styles/components/dashboard.css";

function ConfiguracoesConta() {
  const context = useContext(UsuarioLogadoContext);

  const [dados, setDados] = useState({
    nome: context?.name || "",
    email: context?.email || "",
    telefone: "",
    senhaAtual: "",
    novaSenha: "",
    confirmarSenha: "",
    notificacoesEmail: true,
    atualizacoesAdocao: true,
    perfilPublico: false,
  });

  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;

    setDados((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setMensagem("");
    setErro("");
  }

  function salvarConfiguracoes(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMensagem("");
    setErro("");

    if (dados.novaSenha && !dados.senhaAtual) {
      setErro("Informe sua senha atual para alterá-la.");
      return;
    }

    if (dados.novaSenha !== dados.confirmarSenha) {
      setErro("As senhas não são iguais.");
      return;
    }

    if (dados.novaSenha && dados.novaSenha.length < 6) {
      setErro("A nova senha deve ter pelo menos 6 caracteres.");
      return;
    }

    if (context) {
      context.setUsuario({
        id: context.id,
        name: dados.nome.trim(),
        email: dados.email.trim(),
        foto: context.foto,
        role: context.role,
      });
    }

    setMensagem(
      "Configurações atualizadas na sessão local! A sincronização definitiva dependerá do backend.",
    );
  }

  function cancelarAlteracoes() {
    setDados({
      nome: context?.name || "",
      email: context?.email || "",
      telefone: "",
      senhaAtual: "",
      novaSenha: "",
      confirmarSenha: "",
      notificacoesEmail: true,
      atualizacoesAdocao: true,
      perfilPublico: false,
    });

    setMensagem("");
    setErro("");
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
              <label htmlFor="telefone">Telefone</label>

              <input
                id="telefone"
                type="tel"
                name="telefone"
                value={dados.telefone}
                onChange={handleChange}
                placeholder="(00) 00000-0000"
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
        {erro && (
          <div className="settings-message error" role="alert">
            {erro}
          </div>
        )}

        {mensagem && (
          <div className="settings-message success" role="status">
            {mensagem}
          </div>
        )}

        {/* AÇÕES */}
        <div className="settings-actions">
          <button
            type="button"
            className="settings-cancel-button"
            onClick={cancelarAlteracoes}
          >
            Cancelar
          </button>

          <button type="submit" className="settings-save-button">
            Salvar alterações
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
      : (locationState?.activeItem ?? "Painel Dashboard");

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
        {activeItem === "Painel Dashboard" && (
          <>
            <section className="welcome-banner">
              <h1>
                {role === "ADM"
                  ? "Bem-vindo ao Painel Administrativo!"
                  : role === "ONG"
                    ? "Bem-vindo ao Painel da ONG!"
                    : "Bem-vindo ao seu Painel!"}
              </h1>

              <p>Acompanhe os principais indicadores da sua conta.</p>
            </section>

            <IndicadoresDashboard role={role} />
          </>
        )}

        {/* PÁGINAS DO ADMINISTRADOR */}
        {activeItem === "Gerenciar Animais" && role === "ADM" && (
          <GerenciarAnimais />
        )}

        {activeItem === "Gerenciar ONGs" && role === "ADM" && <GerenciarOngs />}

        {activeItem === "Gerenciar Usuários" && role === "ADM" && (
          <GerenciarUsuarios />
        )}

        {activeItem === "Relatórios" && role === "ADM" && <RelatoriosAdmin />}

        {/* PÁGINAS DA ONG */}
        {role === "ONG" && activeItem === "Meus animais" && <MeusAnimais />}

        {role === "ONG" && activeItem === "Solicitações" && <SolicitacoesOng />}

        {role === "ONG" && activeItem === "Adoções" && <AdocoesOng />}

        {/* MINHAS ADOÇÕES */}
        {activeItem === "Minhas adoções" && role === "USUARIO" && (
          <GerenciarAdocoes />
        )}

        {/* CONFIGURAÇÕES */}
        {activeItem === "Configurações" && <ConfiguracoesConta />}
      </main>
    </div>
  );
}
