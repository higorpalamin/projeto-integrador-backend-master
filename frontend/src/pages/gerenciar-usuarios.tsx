import { useState } from "react";
import { UsersRound, UserCheck, UserX } from "lucide-react";

import ManagementTable from "../components/management-table";
import ManagementModal, {
  type ManagementField,
} from "../components/management-modal";
import { itemToValues, useManagementModal } from "../hooks/useManagementModal";

interface UsuarioAdmin {
  id: number;
  nome: string;
  email: string;
  perfil: string;
  status: string;
}

const usuariosIniciais: UsuarioAdmin[] = [
  {
    id: 1,
    nome: "Maria Oliveira",
    email: "maria@email.com",
    perfil: "USUARIO",
    status: "Ativo",
  },
  {
    id: 2,
    nome: "João Santos",
    email: "joao@email.com",
    perfil: "USUARIO",
    status: "Ativo",
  },
  {
    id: 3,
    nome: "Amigos de Patas",
    email: "amigos@email.com",
    perfil: "ONG",
    status: "Ativo",
  },
  {
    id: 4,
    nome: "Ana Costa",
    email: "ana@email.com",
    perfil: "USUARIO",
    status: "Inativo",
  },
  {
    id: 5,
    nome: "Vida Animal",
    email: "vida@email.com",
    perfil: "ONG",
    status: "Ativo",
  },
];

const camposUsuario: ManagementField[] = [
  { key: "nome", label: "Nome", required: true, placeholder: "Nome completo" },
  {
    key: "email",
    label: "E-mail",
    type: "email",
    required: true,
    placeholder: "usuario@email.com",
  },
  {
    key: "perfil",
    label: "Perfil",
    type: "select",
    options: ["USUARIO", "ONG", "ADM"],
    required: true,
  },
  {
    key: "status",
    label: "Situação",
    type: "select",
    options: ["Ativo", "Inativo"],
    required: true,
  },
];

export default function GerenciarUsuarios() {
  const [usuarios, setUsuarios] = useState<UsuarioAdmin[]>(usuariosIniciais);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");
  const {
    modalState,
    abrirCriar,
    abrirVisualizar,
    abrirEditar,
    abrirExcluir,
    fecharModal,
  } = useManagementModal<UsuarioAdmin>();

  const stats = [
    {
      label: "Total de usuários",
      value: usuarios.length,
      icon: UsersRound,
    },
    {
      label: "Contas ativas",
      value: usuarios.filter((u) => u.status === "Ativo").length,
      icon: UserCheck,
    },
    {
      label: "Contas inativas",
      value: usuarios.filter((u) => u.status === "Inativo").length,
      icon: UserX,
    },
  ];

  function salvarUsuario(values: Record<string, string>) {
    if (modalState?.mode === "create") {
      setUsuarios((prev) => [
        ...prev,
        {
          id: Date.now(),
          nome: values.nome,
          email: values.email,
          perfil: values.perfil,
          status: values.status,
        },
      ]);
    } else if (modalState?.mode === "edit" && modalState.item) {
      const idAlvo = modalState.item.id;
      setUsuarios((prev) =>
        prev.map((u) =>
          u.id === idAlvo
            ? {
                ...u,
                nome: values.nome,
                email: values.email,
                perfil: values.perfil,
                status: values.status,
              }
            : u,
        ),
      );
    }
    fecharModal();
  }

  function confirmarExclusao() {
    if (!modalState?.item) return;
    const idAlvo = modalState.item.id;
    setUsuarios((prev) => prev.filter((u) => u.id !== idAlvo));
    fecharModal();
  }

  return (
    <>
      <ManagementTable
        eyebrow="ADMINISTRAÇÃO DA PLATAFORMA"
        title="Gerenciar Usuários"
        description="Consulte e gerencie os usuários e instituições da plataforma."
        buttonLabel="Cadastrar usuário"
        onAdd={abrirCriar}
        stats={stats}
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
        filterOptions={["Todos", "Ativo", "Inativo"]}
        columns={[
          { key: "nome", label: "Nome" },
          { key: "email", label: "E-mail" },
          {
            key: "perfil",
            label: "Perfil",
            render: (usuario) =>
              usuario.perfil === "ONG"
                ? "ONG"
                : usuario.perfil === "ADM"
                  ? "Administrador"
                  : "Usuário",
          },
          { key: "status", label: "Situação" },
        ]}
        data={usuarios}
        onView={abrirVisualizar}
        onEdit={abrirEditar}
        onDelete={abrirExcluir}
      />

      {modalState && (
        <ManagementModal
          mode={modalState.mode}
          title={
            modalState.mode === "create"
              ? "Cadastrar usuário"
              : modalState.mode === "edit"
                ? `Editar ${modalState.item?.nome}`
                : modalState.mode === "view"
                  ? `Detalhes de ${modalState.item?.nome}`
                  : "Confirmar exclusão"
          }
          fields={camposUsuario}
          initialValues={itemToValues(modalState.item)}
          deleteMessage={`Deseja excluir o usuário "${modalState.item?.nome}"?`}
          onClose={fecharModal}
          onSubmit={salvarUsuario}
          onConfirmDelete={confirmarExclusao}
        />
      )}
    </>
  );
}
