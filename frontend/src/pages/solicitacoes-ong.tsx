import { useContext, useEffect, useState } from 'react';
import ManagementTable from '../components/management-table';
import ManagementModal, {
  type ManagementField,
} from '../components/management-modal';
import { itemToValues, useManagementModal } from '../hooks/useManagementModal';
import { UsuarioLogadoContext } from '../contexts/authContext';
import { adocoesService, type AdocaoRecebidaApi } from '../services/api';
import MensagemToast from '../components/mensagem-toast';

interface SolicitacaoOngItem {
  id: string;
  candidato: string;
  animal: string;
  data: string;
  status: string;
  email: string;
  telefone: string;
  especie: string;
  raca: string;
  idade: string;
  justificativa: string;
}

const camposSolicitacao: ManagementField[] = [
  { key: 'candidato', label: 'Interessado' },
  { key: 'email', label: 'E-mail' },
  { key: 'telefone', label: 'Telefone' },
  { key: 'animal', label: 'Animal' },
  { key: 'especie', label: 'Espécie' },
  { key: 'raca', label: 'Raça' },
  { key: 'idade', label: 'Idade' },
  { key: 'data', label: 'Data da solicitação' },
  { key: 'status', label: 'Status' },
  { key: 'justificativa', label: 'Justificativa' },
];

function SolicitacoesOng() {
  const context = useContext(UsuarioLogadoContext);

  const [solicitacoes, setSolicitacoes] = useState<SolicitacaoOngItem[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Todos');

  const [processando, setProcessando] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [erroAcao, setErroAcao] = useState('');

  const { modalState, abrirVisualizar, fecharModal } =
    useManagementModal<SolicitacaoOngItem>();

  useEffect(() => {
    async function carregarSolicitacoes() {
      if (!context?.token) {
        setErro('Sessão não encontrada. Faça login novamente.');
        setCarregando(false);
        return;
      }

      try {
        setCarregando(true);
        setErro('');

        const dados = await adocoesService.listarRecebidas(context.token);

        const dadosFormatados: SolicitacaoOngItem[] = dados.map(
          (item: AdocaoRecebidaApi) => ({
            id: item.id_adocao,
            candidato: item.usuario.nome,
            email: item.usuario.email,
            telefone: item.usuario.telefone,
            animal: item.pet.nome,
            especie: item.pet.especie,
            raca: item.pet.raca,
            idade: item.pet.idade,
            data: new Date(item.dataSolicitacao).toLocaleDateString('pt-BR', {
              timeZone: 'UTC',
            }),
            status:
              item.status === 'PENDENTE'
                ? 'Pendente'
                : item.status === 'APROVADA'
                  ? 'Aprovada'
                  : 'Recusada',
            justificativa: item.justificativa,
          }),
        );

        setSolicitacoes(dadosFormatados);
      } catch (error) {
        setErro(
          error instanceof Error
            ? error.message
            : 'Não foi possível carregar as solicitações.',
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarSolicitacoes();
  }, [context?.token]);

  const pendentes = solicitacoes.filter(
    (item) => item.status === 'Pendente',
  ).length;

  const aprovadas = solicitacoes.filter(
    (item) => item.status === 'Aprovada',
  ).length;

  const recusadas = solicitacoes.filter(
    (item) => item.status === 'Recusada',
  ).length;

  const solicitacoesFiltradas = solicitacoes.filter((item) => {
    const correspondeBusca =
      item.candidato.toLowerCase().includes(search.toLowerCase()) ||
      item.animal.toLowerCase().includes(search.toLowerCase());

    const correspondeFiltro = filter === 'Todos' || item.status === filter;

    return correspondeBusca && correspondeFiltro;
  });

  if (carregando) {
    return <p>Carregando solicitações...</p>;
  }

  if (erro) {
    return <p>{erro}</p>;
  }

  async function aprovarSolicitacao(item: SolicitacaoOngItem) {
    if (!context?.token) {
      setErroAcao('Sessão expirada. Faça login novamente.');
      return;
    }

    const confirmar = window.confirm(
      `Deseja realmente aprovar a adoção de ${item.animal} para ${item.candidato}?`,
    );

    if (!confirmar) return;

    try {
      setProcessando(true);
      setErroAcao('');
      setMensagem('');

      await adocoesService.aprovar(item.id, context.token);

      setSolicitacoes((prev) =>
        prev.map((solicitacao) =>
          solicitacao.id === item.id
            ? { ...solicitacao, status: 'Aprovada' }
            : solicitacao,
        ),
      );

      setMensagem(`A adoção de ${item.animal} foi aprovada com sucesso!`);
    } catch (error) {
      setErroAcao(
        error instanceof Error
          ? error.message
          : 'Não foi possível aprovar a adoção.',
      );
    } finally {
      setProcessando(false);
    }
  }

  async function recusarSolicitacao(item: SolicitacaoOngItem) {
    if (!context?.token) {
      setErroAcao('Sessão expirada. Faça login novamente.');
      return;
    }

    const confirmar = window.confirm(
      `Deseja realmente recusar a adoção de ${item.animal} para ${item.candidato}?`,
    );

    if (!confirmar) return;

    try {
      setProcessando(true);
      setErroAcao('');
      setMensagem('');

      await adocoesService.recusar(item.id, context.token);

      setSolicitacoes((prev) =>
        prev.map((solicitacao) =>
          solicitacao.id === item.id
            ? { ...solicitacao, status: 'Recusada' }
            : solicitacao,
        ),
      );

      setMensagem(`A solicitação de ${item.animal} foi recusada.`);
    } catch (error) {
      setErroAcao(
        error instanceof Error
          ? error.message
          : 'Não foi possível recusar a adoção.',
      );
    } finally {
      setProcessando(false);
    }
  }

  return (
    <>
      <div className="mensagens-container">
        <MensagemToast
          mensagem={mensagem}
          tipo="sucesso"
          onFechar={() => setMensagem('')}
        />

        <MensagemToast
          mensagem={erroAcao}
          tipo="erro"
          onFechar={() => setErroAcao('')}
        />
      </div>

      {erroAcao && <p className="management-error-message">{erroAcao}</p>}

      {processando && <p>Processando solicitação...</p>}
      <ManagementTable
        eyebrow="ONG"
        title="Solicitações de adoção"
        description="Acompanhe e gerencie os interessados em adotar seus animais."
        stats={[
          { label: 'Total recebidas', value: solicitacoes.length },
          { label: 'Pendentes', value: pendentes },
          { label: 'Aprovadas', value: aprovadas },
          { label: 'Recusadas', value: recusadas },
        ]}
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
        filterOptions={['Todos', 'Pendente', 'Aprovada', 'Recusada']}
        columns={[
          { key: 'candidato', label: 'Interessado' },
          { key: 'animal', label: 'Animal' },
          { key: 'data', label: 'Data da solicitação' },
          { key: 'status', label: 'Status' },
        ]}
        data={solicitacoesFiltradas}
        onView={abrirVisualizar}
        onApprove={aprovarSolicitacao}
        onReject={recusarSolicitacao}
      />

      {modalState && (
        <ManagementModal
          mode="view"
          title={`Solicitação de ${modalState.item?.candidato}`}
          fields={camposSolicitacao}
          initialValues={itemToValues(modalState.item)}
          onClose={fecharModal}
        />
      )}
    </>
  );
}

export default SolicitacoesOng;
