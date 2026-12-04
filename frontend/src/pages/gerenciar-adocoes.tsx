import { useContext, useEffect, useState } from 'react';
import {
  Heart,
  Clock3,
  CheckCircle2,
  XCircle,
  CalendarDays,
  Eye,
  PawPrint,
} from 'lucide-react';

import '../styles/pages/gerenciar-adocoes.css';
import { UsuarioLogadoContext } from '../contexts/authContext';
import { adocoesService, type AdocaoUsuarioApi } from '../services/api';

type Status = 'Todos' | 'Em análise' | 'Aprovada' | 'Recusada';

interface SolicitacaoUsuario {
  id: string;
  animal: string;
  especie: string;
  ong: string;
  data: string;
  status: Exclude<Status, 'Todos'>;
  descricao: string;
  image: string;
  justificativa: string;
  espacoAdequado: boolean;
  passeiosDiarios: boolean;
  filhosMenores: boolean;
  condicoesVeterinarias: boolean;
}

function converterStatus(
  status: AdocaoUsuarioApi['status'],
): SolicitacaoUsuario['status'] {
  const statusMapeado: Record<
    AdocaoUsuarioApi['status'],
    SolicitacaoUsuario['status']
  > = {
    PENDENTE: 'Em análise',
    APROVADA: 'Aprovada',
    RECUSADA: 'Recusada',
  };

  return statusMapeado[status];
}

function mapearAdocao(adocao: AdocaoUsuarioApi): SolicitacaoUsuario {
  return {
    id: adocao.id_adocao,
    animal: adocao.pet.nome,
    especie: adocao.pet.especie,
    ong: adocao.ong.nome,
    data: new Date(adocao.dataSolicitacao).toLocaleDateString('pt-BR', {
      timeZone: 'UTC',
    }),
    status: converterStatus(adocao.status),
    descricao: adocao.pet.desc,
    image: adocao.pet.image,
    justificativa: adocao.justificativa,
    espacoAdequado: adocao.espacoAdequado,
    passeiosDiarios: adocao.passeiosDiarios,
    filhosMenores: adocao.filhosMenores,
    condicoesVeterinarias: adocao.condicoesVeterinarias,
  };
}

export default function GerenciarAdocoes() {
  const context = useContext(UsuarioLogadoContext);

  const [solicitacoes, setSolicitacoes] = useState<SolicitacaoUsuario[]>([]);
  const [filtro, setFiltro] = useState<Status>('Todos');
  const [selecionada, setSelecionada] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarAdocoes() {
      if (!context?.token) {
        setErro('Sua sessão não foi encontrada. Faça login novamente.');
        setCarregando(false);
        return;
      }

      try {
        setCarregando(true);
        setErro('');

        const resultado = await adocoesService.listarMinhasAdocoes(
          context.token,
        );

        setSolicitacoes(resultado.map(mapearAdocao));
      } catch (error) {
        setErro(
          error instanceof Error
            ? error.message
            : 'Não foi possível carregar suas adoções.',
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarAdocoes();
  }, [context?.token]);

  const solicitacoesFiltradas = solicitacoes.filter((item) => {
    return filtro === 'Todos' || item.status === filtro;
  });

  function getStatusClass(status: string) {
    const classes: Record<string, string> = {
      'Em análise': 'pending',
      Aprovada: 'approved',
      Recusada: 'rejected',
    };

    return classes[status] || '';
  }

  const indicadores = [
    {
      titulo: 'Total de solicitações',
      valor: solicitacoes.length,
      icon: Heart,
      color: 'green',
    },
    {
      titulo: 'Em análise',
      valor: solicitacoes.filter((item) => item.status === 'Em análise').length,
      icon: Clock3,
      color: 'blue',
    },
    {
      titulo: 'Aprovadas',
      valor: solicitacoes.filter((item) => item.status === 'Aprovada').length,
      icon: CheckCircle2,
      color: 'orange',
    },
    {
      titulo: 'Recusadas',
      valor: solicitacoes.filter((item) => item.status === 'Recusada').length,
      icon: XCircle,
      color: 'purple',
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
          {(['Todos', 'Em análise', 'Aprovada', 'Recusada'] as Status[]).map(
            (status) => (
              <button
                type="button"
                key={status}
                className={filtro === status ? 'active' : ''}
                onClick={() => setFiltro(status)}
              >
                {status}
              </button>
            ),
          )}
        </div>

        <div className="adocoes-list">
          {carregando ? (
            <div className="adocoes-empty">
              <p>Carregando suas solicitações...</p>
            </div>
          ) : erro ? (
            <div className="adocoes-empty" role="alert">
              <XCircle size={35} />
              <h3>Não foi possível carregar as adoções</h3>
              <p>{erro}</p>
            </div>
          ) : solicitacoesFiltradas.length > 0 ? (
            solicitacoesFiltradas.map((item) => (
              <article className="adocao-request-card" key={item.id}>
                <div className="adocao-pet-icon">
                  {item.image ? (
                    <img src={item.image} alt={item.animal} />
                  ) : (
                    <PawPrint size={30} />
                  )}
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
                </div>

                {selecionada === item.id && (
                  <div className="adocao-details">
                    <strong>Sobre o animal</strong>
                    <p>{item.descricao}</p>

                    <strong>ONG responsável</strong>
                    <p>{item.ong}</p>

                    <strong>Justificativa da adoção</strong>
                    <p>{item.justificativa}</p>

                    <strong>Respostas do formulário</strong>
                    <p>
                      Espaço adequado: {item.espacoAdequado ? 'Sim' : 'Não'}
                    </p>
                    <p>
                      Passeios diários: {item.passeiosDiarios ? 'Sim' : 'Não'}
                    </p>
                    <p>Filhos menores: {item.filhosMenores ? 'Sim' : 'Não'}</p>
                    <p>
                      Condições veterinárias:{' '}
                      {item.condicoesVeterinarias ? 'Sim' : 'Não'}
                    </p>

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
              <p>
                {solicitacoes.length === 0
                  ? 'Você ainda não realizou nenhuma solicitação de adoção.'
                  : 'Não existem solicitações com o status selecionado.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </section>
  );
}
