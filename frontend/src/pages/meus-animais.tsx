import { useState } from "react";
import ManagementTable from "../components/management-table";
import ManagementModal, {
  type ManagementField,
} from "../components/management-modal";
import { itemToValues, useManagementModal } from "../hooks/useManagementModal";

interface AnimalOng {
  id: number;
  nome: string;
  especie: string;
  idade: string;
  sexo: string;
  status: string;
}

const camposAnimalOng: ManagementField[] = [
  { key: "nome", label: "Nome do animal", required: true, placeholder: "Ex.: Rex" },
  {
    key: "especie",
    label: "Espécie",
    type: "select",
    options: ["Cachorro", "Gato"],
    required: true,
  },
  { key: "idade", label: "Idade", required: true, placeholder: "Ex.: 2 anos" },
  {
    key: "sexo",
    label: "Sexo",
    type: "select",
    options: ["Macho", "Fêmea"],
    required: true,
  },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: ["Disponível", "Em processo", "Adotado"],
    required: true,
  },
];

function MeusAnimais() {
  const [animais, setAnimais] = useState<AnimalOng[]>([
    {
      id: 1,
      nome: "Rex",
      especie: "Cachorro",
      idade: "2 anos",
      sexo: "Macho",
      status: "Disponível",
    },
    {
      id: 2,
      nome: "Mimi",
      especie: "Gato",
      idade: "1 ano",
      sexo: "Fêmea",
      status: "Disponível",
    },
    {
      id: 3,
      nome: "Thor",
      especie: "Cachorro",
      idade: "3 anos",
      sexo: "Macho",
      status: "Em processo",
    },
    {
      id: 4,
      nome: "Luna",
      especie: "Gato",
      idade: "6 meses",
      sexo: "Fêmea",
      status: "Adotado",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");
  const {
    modalState,
    abrirCriar,
    abrirVisualizar,
    abrirEditar,
    abrirExcluir,
    fecharModal,
  } = useManagementModal<AnimalOng>();

  function salvarAnimal(values: Record<string, string>) {
    if (modalState?.mode === "create") {
      const novoAnimal: AnimalOng = {
        id: Date.now(),
        nome: values.nome,
        especie: values.especie,
        idade: values.idade,
        sexo: values.sexo,
        status: values.status,
      };
      setAnimais((prev) => [...prev, novoAnimal]);
    } else if (modalState?.mode === "edit" && modalState.item) {
      const idAlvo = modalState.item.id;
      setAnimais((prev) =>
        prev.map((item) =>
          item.id === idAlvo
            ? {
                ...item,
                nome: values.nome,
                especie: values.especie,
                idade: values.idade,
                sexo: values.sexo,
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
    setAnimais((prev) => prev.filter((item) => item.id !== idAlvo));
    fecharModal();
  }

  const disponiveis = animais.filter(
    (animal) => animal.status === "Disponível",
  ).length;
  const emProcesso = animais.filter(
    (animal) => animal.status === "Em processo",
  ).length;
  const adotados = animais.filter(
    (animal) => animal.status === "Adotado",
  ).length;

  return (
    <>
      <ManagementTable
        eyebrow="ONG"
        title="Meus animais"
        description="Gerencie os animais cadastrados pela sua organização."
        buttonLabel="Cadastrar animal"
        onAdd={abrirCriar}
        stats={[
          { label: "Total de animais", value: animais.length },
          { label: "Disponíveis", value: disponiveis },
          { label: "Em processo", value: emProcesso },
          { label: "Adotados", value: adotados },
        ]}
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
        filterOptions={["Todos", "Disponível", "Em processo", "Adotado"]}
        columns={[
          { key: "nome", label: "Animal" },
          { key: "especie", label: "Espécie" },
          { key: "idade", label: "Idade" },
          { key: "sexo", label: "Sexo" },
          { key: "status", label: "Status" },
        ]}
        data={animais}
        onView={abrirVisualizar}
        onEdit={abrirEditar}
        onDelete={abrirExcluir}
      />

      {modalState && (
        <ManagementModal
          mode={modalState.mode}
          title={
            modalState.mode === "create"
              ? "Cadastrar animal"
              : modalState.mode === "edit"
                ? `Editar ${modalState.item?.nome}`
                : modalState.mode === "view"
                  ? `Detalhes de ${modalState.item?.nome}`
                  : "Confirmar exclusão"
          }
          fields={camposAnimalOng}
          initialValues={itemToValues(modalState.item)}
          deleteMessage={`Deseja excluir o animal "${modalState.item?.nome}"?`}
          onClose={fecharModal}
          onSubmit={salvarAnimal}
          onConfirmDelete={confirmarExclusao}
        />
      )}
    </>
  );
}

export default MeusAnimais;
