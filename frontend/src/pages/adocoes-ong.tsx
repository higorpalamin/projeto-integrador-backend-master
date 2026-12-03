import { useState } from "react";
import ManagementTable from "../components/management-table";
import ManagementModal, {
  type ManagementField,
} from "../components/management-modal";
import { itemToValues, useManagementModal } from "../hooks/useManagementModal";

interface AdocaoOngItem {
  id: number;
  animal: string;
  adotante: string;
  dataInicio: string;
  status: string;
}

const camposAdocao: ManagementField[] = [
  { key: "animal", label: "Animal", required: true },
  { key: "adotante", label: "Adotante", required: true },
  { key: "dataInicio", label: "Data de início", required: true },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: ["Em andamento", "Concluída"],
    required: true,
  },
];

function AdocoesOng() {
  const [adocoes, setAdocoes] = useState<AdocaoOngItem[]>([
    {
      id: 1,
      animal: "Mimi",
      adotante: "João Santos",
      dataInicio: "09/11/2026",
      status: "Em andamento",
    },
    {
      id: 2,
      animal: "Luna",
      adotante: "Pedro Lima",
      dataInicio: "05/11/2026",
      status: "Concluída",
    },
    {
      id: 3,
      animal: "Bob",
      adotante: "Mariana Souza",
      dataInicio: "04/11/2026",
      status: "Em andamento",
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
  } = useManagementModal<AdocaoOngItem>();

  function salvarAdocao(values: Record<string, string>) {
    if (modalState?.mode === "edit" && modalState.item) {
      const idAlvo = modalState.item.id;
      setAdocoes((prev) =>
        prev.map((item) =>
          item.id === idAlvo
            ? {
                ...item,
                animal: values.animal,
                adotante: values.adotante,
                dataInicio: values.dataInicio,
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
    setAdocoes((prev) => prev.filter((item) => item.id !== idAlvo));
    fecharModal();
  }

  const emAndamento = adocoes.filter(
    (item) => item.status === "Em andamento",
  ).length;
  const concluidas = adocoes.filter(
    (item) => item.status === "Concluída",
  ).length;

  return (
    <>
      <ManagementTable
        eyebrow="ONG"
        title="Adoções"
        description="Acompanhe os processos de adoção realizados pela sua organização."
        stats={[
          { label: "Total de adoções", value: adocoes.length },
          { label: "Em andamento", value: emAndamento },
          { label: "Concluídas", value: concluidas },
        ]}
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
        filterOptions={["Todos", "Em andamento", "Concluída"]}
        columns={[
          { key: "animal", label: "Animal" },
          { key: "adotante", label: "Adotante" },
          { key: "dataInicio", label: "Data de início" },
          { key: "status", label: "Status" },
        ]}
        data={adocoes}
        onView={abrirVisualizar}
        onEdit={abrirEditar}
        onDelete={abrirExcluir}
      />

      {modalState && (
        <ManagementModal
          mode={modalState.mode}
          title={
            modalState.mode === "edit"
              ? `Atualizar adoção de ${modalState.item?.animal}`
              : modalState.mode === "view"
                ? `Adoção de ${modalState.item?.animal}`
                : "Confirmar exclusão"
          }
          fields={camposAdocao}
          initialValues={itemToValues(modalState.item)}
          deleteMessage={`Deseja excluir o registro de adoção de "${modalState.item?.animal}"?`}
          onClose={fecharModal}
          onSubmit={salvarAdocao}
          onConfirmDelete={confirmarExclusao}
        />
      )}
    </>
  );
}

export default AdocoesOng;
