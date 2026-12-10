import { useState } from 'react';
import { PawPrint, Heart, ClipboardList } from 'lucide-react';

import ManagementTable from '../components/management-table';
import ManagementModal, {
  type ManagementField,
} from '../components/management-modal';
import { itemToValues, useManagementModal } from '../hooks/useManagementModal';

interface AnimalAdmin {
  id: number;
  nome: string;
  especie: string;
  raca: string;
  idade: string;
  ong: string;
  status: string;
}

const animaisIniciais: AnimalAdmin[] = [
  {
    id: 1,
    nome: 'Rex',
    especie: 'Cachorro',
    raca: 'Labrador',
    idade: '2 anos',
    ong: 'Amigos de Patas',
    status: 'Disponível',
  },
  {
    id: 2,
    nome: 'Mimi',
    especie: 'Gato',
    raca: 'Siamês',
    idade: '1 ano',
    ong: 'Vida Animal',
    status: 'Disponível',
  },
  {
    id: 3,
    nome: 'Thor',
    especie: 'Cachorro',
    raca: 'Golden Retriever',
    idade: '3 anos',
    ong: 'Amigos de Patas',
    status: 'Adotado',
  },
  {
    id: 4,
    nome: 'Luna',
    especie: 'Gato',
    raca: 'SRD',
    idade: '6 meses',
    ong: 'Anjos de Quatro Patas',
    status: 'Disponível',
  },
  {
    id: 5,
    nome: 'Bob',
    especie: 'Cachorro',
    raca: 'SRD',
    idade: '4 anos',
    ong: 'Vida Animal',
    status: 'Pendente',
  },
];

const camposAnimalAdmin: ManagementField[] = [
  {
    key: 'nome',
    label: 'Animal',
    required: true,
    placeholder: 'Ex.: Rex',
  },
  {
    key: 'especie',
    label: 'Espécie',
    type: 'select',
    options: ['Cachorro', 'Gato'],
    required: true,
  },
  {
    key: 'raca',
    label: 'Raça',
    required: true,
    placeholder: 'Ex.: SRD',
  },
  {
    key: 'porte',
    label: 'Porte',
    type: 'select',
    placeholder: 'Selecione o porte',
    options: ['Pequeno', 'Médio', 'Grande'],
    required: true,
  },
  {
    key: 'idade',
    label: 'Idade',
    type: 'select',
    placeholder: 'Selecione a idade',
    options: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'],
    required: true,
  },
  {
    key: 'ong',
    label: 'ONG responsável',
    required: true,
    placeholder: 'Nome da ONG',
  },
  {
    key: 'status',
    label: 'Situação',
    type: 'select',
    options: ['Disponível', 'Adotado', 'Pendente'],
    required: true,
  },
];

export default function GerenciarAnimais() {
  const [animais, setAnimais] = useState<AnimalAdmin[]>(animaisIniciais);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Todos');
  const {
    modalState,
    abrirCriar,
    abrirVisualizar,
    abrirEditar,
    abrirExcluir,
    fecharModal,
  } = useManagementModal<AnimalAdmin>();

  const stats = [
    {
      label: 'Total de animais',
      value: animais.length,
      icon: PawPrint,
    },
    {
      label: 'Disponíveis',
      value: animais.filter((a) => a.status === 'Disponível').length,
      icon: Heart,
    },
    {
      label: 'Adotados',
      value: animais.filter((a) => a.status === 'Adotado').length,
      icon: ClipboardList,
    },
  ];

  function salvarAnimal(values: Record<string, string>) {
    if (modalState?.mode === 'create') {
      setAnimais((prev) => [
        ...prev,
        {
          id: Date.now(),
          nome: values.nome,
          especie: values.especie,
          raca: values.raca,
          idade: values.idade,
          ong: values.ong,
          status: values.status,
        },
      ]);
    } else if (modalState?.mode === 'edit' && modalState.item) {
      const idAlvo = modalState.item.id;
      setAnimais((prev) =>
        prev.map((a) =>
          a.id === idAlvo
            ? {
                ...a,
                nome: values.nome,
                especie: values.especie,
                raca: values.raca,
                idade: values.idade,
                ong: values.ong,
                status: values.status,
              }
            : a,
        ),
      );
    }
    fecharModal();
  }

  function confirmarExclusao() {
    if (!modalState?.item) return;
    const idAlvo = modalState.item.id;
    setAnimais((prev) => prev.filter((a) => a.id !== idAlvo));
    fecharModal();
  }

  return (
    <>
      <ManagementTable
        eyebrow="ADMINISTRAÇÃO DA PLATAFORMA"
        title="Gerenciar Animais"
        description="Consulte e gerencie todos os animais cadastrados na plataforma."
        buttonLabel="Cadastrar animal"
        onAdd={abrirCriar}
        stats={stats}
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
        filterOptions={['Todos', 'Disponível', 'Adotado', 'Pendente']}
        columns={[
          { key: 'nome', label: 'Animal' },
          { key: 'especie', label: 'Espécie' },
          { key: 'raca', label: 'Raça' },
          { key: 'idade', label: 'Idade' },
          { key: 'ong', label: 'ONG responsável' },
          { key: 'status', label: 'Situação' },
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
            modalState.mode === 'create'
              ? 'Cadastrar animal'
              : modalState.mode === 'edit'
                ? `Editar ${modalState.item?.nome}`
                : modalState.mode === 'view'
                  ? `Detalhes de ${modalState.item?.nome}`
                  : 'Confirmar exclusão'
          }
          fields={camposAnimalAdmin}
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
