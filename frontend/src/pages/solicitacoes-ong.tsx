import { useState } from "react";
import ManagementTable from "../components/management-table";
import ManagementModal, {
  type ManagementField,
} from "../components/management-modal";
import { itemToValues, useManagementModal } from "../hooks/useManagementModal";

interface SolicitacaoOngItem {
  id: number;
  candidato: string;
  animal: string;
  data: string;
  status: string;
}

const camposSolicitacao: ManagementField[] = [
  { key: "candidato", label: "Interessado", required: true },
  { key: "animal", label: "Animal", required: true },
  { key: "data", label: "Data da solicitação", required: true },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: ["Pendente", "Aprovada", "Recusada"],
    required: true,
  },
];

function SolicitacoesOng() {
  const [solicitacoes, setSolicitacoes] = useState<SolicitacaoOngItem[]>([
    {
      id: 1,
      candidato: "Maria Oliveira",
      animal: "Rex",
      data: "10/11/2026",
      status: "Pendente",
    },
    {
      id: 2,
      candidato: "João Santos",
      animal: "Mimi",
      data: "09/11/2026",
      status: "Aprovada",
    },
    {
      id: 3,
      candidato: "Ana Costa",
      animal: "Thor",
      data: "08/11/2026",
      status: "Pendente",
    },
    {
      id: 4,
      candidato: "Pedro Lima",
      animal: "Luna",
      data: "07/11/2026",
      status: "Recusada",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");
  const {
    modalState,
    abrirVisualizar,
    abrirEditar,
    abrirExcluir,
    fecharModal,
  } = useManagementModal<SolicitacaoOngItem>();

  function salvarSolicitacao(values: Record<string, string>) {
    if (modalState?.mode === "edit" && modalState.item) {
      const idAlvo = modalState.item.id;
      setSolicitacoes((prev) =>
        prev.map((item) =>
          item.id === idAlvo
            ? {
                ...item,
                candidato: values.candidato,
                animal: values.animal,
                data: values.data,
                status: values.status,
              }
            : item,
        ),
      );
    }
    fecharModal();
  }

  function confirmarExclusao() {
    if (!modalState?.item) return;
    const idAlvo = modalState.item.id;
    setSolicitacoes((prev) => prev.filter((item) => item.id !== idAlvo));
    fecharModal();
  }

  const pendentes = solicitacoes.filter(
    (item) => item.status === "Pendente",
  ).length;
  const aprovadas = solicitacoes.filter(
    (item) => item.status === "Aprovada",
  ).length;
  const recusadas = solicitacoes.filter(
    (item) => item.status === "Recusada",
  ).length;

  return (
    <>
      <ManagementTable
        eyebrow="ONG"
        title="Solicitações de adoção"
        description="Acompanhe e gerencie os interessados em adotar seus animais."
        stats={[
          { label: "Total recebidas", value: solicitacoes.length },
          { label: "Pendentes", value: pendentes },
          { label: "Aprovadas", value: aprovadas },
          { label: "Recusadas", value: recusadas },
        ]}
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
        filterOptions={["Todos", "Pendente", "Aprovada", "Recusada"]}
        columns={[
          { key: "candidato", label: "Interessado" },
          { key: "animal", label: "Animal" },
          { key: "data", label: "Data da solicitação" },
          { key: "status", label: "Status" },
        ]}
        data={solicitacoes}
        onView={abrirVisualizar}
        onEdit={abrirEditar}
        onDelete={abrirExcluir}
      />

      {modalState && (
        <ManagementModal
          mode={modalState.mode}
          title={
            modalState.mode === "edit"
              ? `Atualizar solicitação de ${modalState.item?.candidato}`
              : modalState.mode === "view"
                ? `Solicitação de ${modalState.item?.candidato}`
                : "Confirmar exclusão"
          }
          fields={camposSolicitacao}
          initialValues={itemToValues(modalState.item)}
          deleteMessage={`Deseja excluir a solicitação de "${modalState.item?.candidato}" para "${modalState.item?.animal}"?`}
          onClose={fecharModal}
          onSubmit={salvarSolicitacao}
          onConfirmDelete={confirmarExclusao}
        />
      )}
    </>
  );
}

export default SolicitacoesOng;
