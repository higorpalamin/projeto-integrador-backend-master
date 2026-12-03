import { useState } from "react";
import { Building2, ShieldCheck, Clock3 } from "lucide-react";

import ManagementTable from "../components/management-table";
import ManagementModal, {
  type ManagementField,
} from "../components/management-modal";
import { itemToValues, useManagementModal } from "../hooks/useManagementModal";

interface OngAdmin {
  id: number;
  nome: string;
  email: string;
  cidade: string;
  telefone: string;
  status: string;
}

const ongsIniciais: OngAdmin[] = [
  {
    id: 1,
    nome: "Amigos de Patas",
    email: "contato@amigosdepatas.org",
    cidade: "Bauru - SP",
    telefone: "(14) 99999-1111",
    status: "Ativo",
  },
  {
    id: 2,
    nome: "Vida Animal",
    email: "contato@vidaanimal.org",
    cidade: "Jaú - SP",
    telefone: "(14) 99999-2222",
    status: "Ativo",
  },
  {
    id: 3,
    nome: "Anjos de Quatro Patas",
    email: "anjos@email.com",
    cidade: "Marília - SP",
    telefone: "(14) 99999-3333",
    status: "Pendente",
  },
  {
    id: 4,
    nome: "Projeto Esperança Animal",
    email: "projeto@email.com",
    cidade: "Botucatu - SP",
    telefone: "(14) 99999-4444",
    status: "Inativo",
  },
];

const camposOng: ManagementField[] = [
  {
    key: "nome",
    label: "Instituição",
    required: true,
    placeholder: "Nome da ONG",
  },
  {
    key: "email",
    label: "E-mail",
    type: "email",
    required: true,
    placeholder: "contato@ong.org",
  },
  {
    key: "cidade",
    label: "Localização",
    required: true,
    placeholder: "Cidade - UF",
  },
  {
    key: "telefone",
    label: "Telefone",
    required: true,
    placeholder: "(00) 99999-9999",
  },
  {
    key: "status",
    label: "Situação",
    type: "select",
    options: ["Ativo", "Pendente", "Inativo"],
    required: true,
  },
];

export default function GerenciarOngs() {
  const [ongs, setOngs] = useState<OngAdmin[]>(ongsIniciais);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");
  const {
    modalState,
    abrirCriar,
    abrirVisualizar,
    abrirEditar,
    abrirExcluir,
    fecharModal,
  } = useManagementModal<OngAdmin>();

  const stats = [
    {
      label: "Total de ONGs",
      value: ongs.length,
      icon: Building2,
    },
    {
      label: "ONGs ativas",
      value: ongs.filter((o) => o.status === "Ativo").length,
      icon: ShieldCheck,
    },
    {
      label: "Aguardando aprovação",
      value: ongs.filter((o) => o.status === "Pendente").length,
      icon: Clock3,
    },
  ];

  function salvarOng(values: Record<string, string>) {
    if (modalState?.mode === "create") {
      setOngs((prev) => [
        ...prev,
        {
          id: Date.now(),
          nome: values.nome,
          email: values.email,
          cidade: values.cidade,
          telefone: values.telefone,
          status: values.status,
        },
      ]);
    } else if (modalState?.mode === "edit" && modalState.item) {
      const idAlvo = modalState.item.id;
      setOngs((prev) =>
        prev.map((o) =>
          o.id === idAlvo
            ? {
                ...o,
                nome: values.nome,
                email: values.email,
                cidade: values.cidade,
                telefone: values.telefone,
                status: values.status,
              }
            : o,
        ),
      );
    }
    fecharModal();
  }

  function confirmarExclusao() {
    if (!modalState?.item) return;
    const idAlvo = modalState.item.id;
    setOngs((prev) => prev.filter((o) => o.id !== idAlvo));
    fecharModal();
  }

  return (
    <>
      <ManagementTable
        eyebrow="ADMINISTRAÇÃO DA PLATAFORMA"
        title="Gerenciar ONGs"
        description="Gerencie as instituições cadastradas e acompanhe suas situações."
        buttonLabel="Cadastrar ONG"
        onAdd={abrirCriar}
        stats={stats}
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
        filterOptions={["Todos", "Ativo", "Pendente", "Inativo"]}
        columns={[
          { key: "nome", label: "Instituição" },
          { key: "email", label: "E-mail" },
          { key: "cidade", label: "Localização" },
          { key: "telefone", label: "Telefone" },
          { key: "status", label: "Situação" },
        ]}
        data={ongs}
        onView={abrirVisualizar}
        onEdit={abrirEditar}
        onDelete={abrirExcluir}
      />

      {modalState && (
        <ManagementModal
          mode={modalState.mode}
          title={
            modalState.mode === "create"
              ? "Cadastrar ONG"
              : modalState.mode === "edit"
                ? `Editar ${modalState.item?.nome}`
                : modalState.mode === "view"
                  ? `Detalhes de ${modalState.item?.nome}`
                  : "Confirmar exclusão"
          }
          fields={camposOng}
          initialValues={itemToValues(modalState.item)}
          deleteMessage={`Deseja excluir a ONG "${modalState.item?.nome}"?`}
          onClose={fecharModal}
          onSubmit={salvarOng}
          onConfirmDelete={confirmarExclusao}
        />
      )}
    </>
  );
}
