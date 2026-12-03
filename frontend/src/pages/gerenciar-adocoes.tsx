import { useContext, useState } from "react";
import {
  Heart,
  Clock3,
  CheckCircle2,
  XCircle,
  CalendarDays,
  Eye,
  Ban,
  PawPrint,
} from "lucide-react";

import "../styles/pages/gerenciar-adocoes.css";
import { UsuarioLogadoContext } from "../contexts/authContext";
import { adocoesService, type SolicitacaoLocalItem } from "../services/api";

type Status = "Todos" | "Em análise" | "Aprovada" | "Recusada";

export default function GerenciarAdocoes() {
  const context = useContext(UsuarioLogadoContext);
  const [solicitacoes, setSolicitacoes] = useState<SolicitacaoLocalItem[]>(() =>
    adocoesService.listarSolicitacoesUsuario(context?.id),
  );

  const [filtro, setFiltro] = useState<Status>("Todos");
  const [selecionada, setSelecionada] = useState<number | null>(null);
  const [confirmandoCancelamento, setConfirmandoCancelamento] = useState<
    number | null
  >(null);

  const solicitacoesFiltradas = solicitacoes.filter((item) => {
    return filtro === "Todos" || item.status === filtro;
  });

  function confirmarCancelamento(id: number) {
    const atualizadas = solicitacoes.map((item) =>
      item.id === id ? { ...item, status: "Cancelada" as const } : item,
    );
    setSolicitacoes(atualizadas);
    adocoesService.salvarSolicitacoesUsuario(atualizadas);
    setConfirmandoCancelamento(null);
    setSelecionada(null);
  }

  function getStatusClass(status: string) {
    const classes: Record<string, string> = {
      "Em análise": "pending",
      Aprovada: "approved",
      Recusada: "rejected",
      Cancelada: "cancelled",
    };

    return classes[status] || "";
  }

  const indicadores = [
    {
      titulo: "Total de solicitações",
      valor: solicitacoes.length,
      icon: Heart,
      color: "green",
    },
    {
      titulo: "Em análise",
      valor: solicitacoes.filter((item) => item.status === "Em análise").length,
      icon: Clock3,
      color: "blue",
    },
    {
      titulo: "Aprovadas",
      valor: solicitacoes.filter((item) => item.status === "Aprovada").length,
      icon: CheckCircle2,
      color: "orange",
    },
    {
      titulo: "Recusadas",
      valor: solicitacoes.filter((item) => item.status === "Recusada").length,
      icon: XCircle,
      color: "purple",
    },
  ];

  return (
    <section className="adocoes-container">
      <header className="adocoes-header">
        <div>
          <span className="adocoes-eyebrow">ÁREA DO USUÁRIO</span>

          <h1>Gerenciar adoções</h1>

          <p>
            Acompanhe suas solicitações e fique por dentro do processo de adoção
            dos seus futuros companheiros.
          </p>
        </div>
      </header>

      <div className="adocoes-indicators">
        {indicadores.map((item) => {
          const Icon = item.icon;

          return (
            <article
              className={`adocao-indicator ${item.color}`}
              key={item.titulo}
            >
              <div className="adocao-indicator-icon">
                <Icon size={25} />
              </div>

              <div>
                <p>{item.titulo}</p>
                <strong>{item.valor}</strong>
              </div>
            </article>
          );
        })}
      </div>

      <section className="panel adocoes-panel">
        <div className="adocoes-panel-header">
          <div>
            <h2>Minhas solicitações</h2>
            <p>Consulte o andamento dos seus pedidos de adoção.</p>
          </div>

          <span className="adocoes-total">
            {solicitacoes.length} solicitações
          </span>
        </div>

        <div className="adocoes-filters">
          {(["Todos", "Em análise", "Aprovada", "Recusada"] as Status[]).map(
            (status) => (
              <button
                type="button"
                key={status}
                className={filtro === status ? "active" : ""}
                onClick={() => setFiltro(status)}
              >
                {status}
              </button>
            ),
          )}
        </div>

        <div className="adocoes-list">
          {solicitacoesFiltradas.length > 0 ? (
            solicitacoesFiltradas.map((item) => (
              <article className="adocao-request-card" key={item.id}>
                <div className="adocao-pet-icon">
                  <PawPrint size={30} />
                </div>

                <div className="adocao-request-info">
                  <div className="adocao-request-title">
                    <h3>{item.animal}</h3>

                    <span
                      className={`adocao-status ${getStatusClass(item.status)}`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <p>
                    {item.especie} • ONG {item.ong}
                  </p>

                  <span className="adocao-date">
                    <CalendarDays size={15} />
                    Solicitação em {item.data}
                  </span>
                </div>

                <div className="adocao-actions">
                  <button
                    type="button"
                    className="adocao-details-button"
                    onClick={() =>
                      setSelecionada(selecionada === item.id ? null : item.id)
                    }
                  >
                    <Eye size={17} />
                    Detalhes
                  </button>

                  {item.status === "Em análise" &&
                    (confirmandoCancelamento === item.id ? (
                      <>
                        <button
                          type="button"
                          className="adocao-cancel-button"
                          onClick={() => confirmarCancelamento(item.id)}
                        >
                          Confirmar
                        </button>
                        <button
                          type="button"
                          className="adocao-details-button"
                          onClick={() => setConfirmandoCancelamento(null)}
                        >
                          Voltar
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        className="adocao-cancel-button"
                        onClick={() => setConfirmandoCancelamento(item.id)}
                      >
                        <Ban size={16} />
                        Cancelar
                      </button>
                    ))}
                </div>

                {selecionada === item.id && (
                  <div className="adocao-details">
                    <strong>Sobre a solicitação / animal</strong>
                    <p>{item.descricao}</p>

                    <strong>ONG responsável</strong>
                    <p>{item.ong}</p>

                    <strong>Status da solicitação</strong>
                    <p>{item.status}</p>
                  </div>
                )}
              </article>
            ))
          ) : (
            <div className="adocoes-empty">
              <Heart size={35} />
              <h3>Nenhuma solicitação encontrada</h3>
              <p>Não existem solicitações com o status selecionado.</p>
            </div>
          )}
        </div>
      </section>
    </section>
  );
}
