import { useContext, useEffect, useState } from 'react';

import ManagementTable from '../components/management-table';
import ManagementModal, {
  type ManagementField,
} from '../components/management-modal';

import { itemToValues, useManagementModal } from '../hooks/useManagementModal';
import { UsuarioLogadoContext } from '../contexts/authContext';
import { petsService } from '../services/api';
import MensagemToast from '../components/mensagem-toast';
import type { PorteType } from '../types/pet-type';

interface AnimalOng {
  id: string;
  nome: string;
  especie: string;
  raca: string;
  idade: string;
  sexo: string;
  status: string;
  isVacinado: boolean;
  isCastrado: boolean;
  porte: string;
  cidade: string;
  responsavel: string;
  desc: string;
  image: string;
}

const camposCadastro: ManagementField[] = [
  {
    key: 'nome',
    label: 'Nome do animal',
    required: true,
    placeholder: 'Ex.: Rex',
  },
  {
    key: 'especie',
    label: 'Espécie',
    type: 'select',
    options: ['Canina', 'Felina'],
    required: true,
  },
  {
    key: 'raca',
    label: 'Raça',
    required: true,
    placeholder: 'Ex.: Labrador',
  },
  {
    key: 'sexo',
    label: 'Sexo',
    type: 'select',
    options: ['Macho', 'Fêmea'],
    required: true,
  },
  {
    key: 'idade',
    label: 'Idade',
    type: 'select',
    options: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'],
    placeholder: 'Selecione a idade',
    required: true,
  },
  {
    key: 'porte',
    label: 'Porte',
    type: 'select',
    options: ['Pequeno', 'Médio', 'Grande'],
    placeholder: 'Selecione o porte',
    required: true,
  },
  {
    key: 'cidade',
    label: 'Cidade',
    required: true,
    placeholder: 'Ex.: Bauru',
  },
  {
    key: 'responsavel',
    label: 'Responsável',
    required: true,
    placeholder: 'Nome do responsável',
  },
  {
    key: 'isVacinado',
    label: 'Vacinado?',
    type: 'select',
    options: ['Sim', 'Não'],
    required: true,
  },
  {
    key: 'isCastrado',
    label: 'Castrado?',
    type: 'select',
    options: ['Sim', 'Não'],
    required: true,
  },
  {
    key: 'desc',
    label: 'Descrição',
    required: true,
    placeholder: 'Conte um pouco sobre o animal',
  },
  {
    key: 'image',
    label: 'URL da imagem',
    required: true,
    placeholder: 'https://exemplo.com/imagem.jpg',
  },
];

const camposDetalhes: ManagementField[] = [
  { key: 'nome', label: 'Nome' },
  { key: 'especie', label: 'Espécie' },
  { key: 'raca', label: 'Raça' },
  { key: 'idade', label: 'Idade' },
  { key: 'sexo', label: 'Sexo' },
  { key: 'porte', label: 'Porte' },
  { key: 'cidade', label: 'Cidade' },
  { key: 'responsavel', label: 'Responsável' },
  { key: 'isVacinado', label: 'Vacinado' },
  { key: 'isCastrado', label: 'Castrado' },
  { key: 'status', label: 'Status' },
  { key: 'desc', label: 'Descrição' },
  { key: 'image', label: 'Imagem' },
];

function traduzirStatus(status: string) {
  const statusMap: Record<string, string> = {
    DISPONIVEL: 'Disponível',
    EM_PROCESSO: 'Em processo',
    ADOTADO: 'Adotado',
  };

  return statusMap[status] ?? status;
}

function MeusAnimais() {
  const context = useContext(UsuarioLogadoContext);

  const [animais, setAnimais] = useState<AnimalOng[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [salvando, setSalvando] = useState(false);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Todos');

  const {
    modalState,
    abrirCriar,
    abrirVisualizar,
    fecharModal,
    abrirEditar,
    abrirExcluir,
  } = useManagementModal<AnimalOng>();

  async function carregarAnimais() {
    if (!context?.id || context.role !== 'ONG') {
      setErro('Não foi possível identificar a ONG autenticada.');
      setCarregando(false);
      return;
    }

    try {
      setErro('');

      const resultado = await petsService.listarPorOng(context.id);

      const animaisFormatados: AnimalOng[] = resultado.map((pet) => ({
        id: String(pet.id),
        nome: pet.title,
        especie: pet.especie,
        raca: pet.raca,
        idade: pet.idade,
        sexo: pet.sexo,
        status: traduzirStatus(
          (pet as typeof pet & { status?: string }).status ?? 'DISPONIVEL',
        ),
        isVacinado: pet.isVacinado,
        isCastrado: pet.isCastrado,
        porte: String(pet.porte),
        cidade: pet.cidade,
        responsavel: pet.responsavel,
        desc: pet.desc,
        image: pet.image,
      }));

      setAnimais(animaisFormatados);
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível carregar os animais.',
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarAnimais();
  }, [context?.id, context?.role]);

  function isPorteType(porte: string): porte is PorteType {
    return ['Pequeno', 'Médio', 'Grande'].includes(porte);
  }

  async function salvarAnimal(values: Record<string, string>) {
    if (!context?.token) {
      setErro('Sessão expirada. Faça login novamente.');
      return;
    }

    if (!isPorteType(values.porte)) {
      setErro('Selecione um porte válido para o animal.');
      return;
    }

    try {
      setSalvando(true);
      setErro('');
      setMensagem('');

      const dados = {
        nome: values.nome,
        especie: values.especie,
        raca: values.raca,
        sexo: values.sexo,
        idade: values.idade,
        isVacinado: values.isVacinado === 'Sim',
        isCastrado: values.isCastrado === 'Sim',
        porte: values.porte,
        cidade: values.cidade,
        responsavel: values.responsavel,
        desc: values.desc,
        image: values.image,
      };

      if (modalState?.mode === 'create') {
        await petsService.cadastrar(dados, context.token);
        setMensagem('Animal cadastrado com sucesso!');
      } else if (modalState?.mode === 'edit' && modalState.item) {
        await petsService.alterar(modalState.item.id, dados, context.token);
        setMensagem('Animal alterado com sucesso!');
      }

      fecharModal();
      await carregarAnimais();
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível salvar os dados do animal.',
      );
    } finally {
      setSalvando(false);
    }
  }

  async function confirmarExclusao() {
    if (!modalState?.item || !context?.token) {
      setErro('Não foi possível identificar o animal ou a sessão.');
      return;
    }

    try {
      setSalvando(true);
      setErro('');
      setMensagem('');

      await petsService.excluir(modalState.item.id, context.token);

      fecharModal();
      setMensagem('Animal excluído com sucesso!');

      await carregarAnimais();
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível excluir o animal.',
      );
    } finally {
      setSalvando(false);
    }
  }

  const disponiveis = animais.filter(
    (animal) => animal.status === 'Disponível',
  ).length;

  const emProcesso = animais.filter(
    (animal) => animal.status === 'Em processo',
  ).length;

  const adotados = animais.filter(
    (animal) => animal.status === 'Adotado',
  ).length;

  return (
    <>
      <div className="mensagens-container">
        <MensagemToast
          mensagem={mensagem}
          tipo="sucesso"
          onFechar={() => setMensagem('')}
        />

        <MensagemToast
          mensagem={erro}
          tipo="erro"
          onFechar={() => setErro('')}
        />
      </div>

      <ManagementTable
        eyebrow="ONG"
        title="Meus animais"
        description="Gerencie os animais cadastrados pela sua organização."
        buttonLabel="Cadastrar animal"
        onAdd={abrirCriar}
        stats={[
          { label: 'Total de animais', value: animais.length },
          { label: 'Disponíveis', value: disponiveis },
          { label: 'Em processo', value: emProcesso },
          { label: 'Adotados', value: adotados },
        ]}
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
        filterOptions={['Todos', 'Disponível', 'Em processo', 'Adotado']}
        columns={[
          { key: 'nome', label: 'Animal' },
          { key: 'especie', label: 'Espécie' },
          { key: 'idade', label: 'Idade' },
          { key: 'sexo', label: 'Sexo' },
          { key: 'status', label: 'Status' },
        ]}
        data={animais}
        onView={abrirVisualizar}
        onEdit={abrirEditar}
        onDelete={abrirExcluir}
      />

      {carregando && <p>Carregando animais...</p>}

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
          fields={modalState.mode === 'view' ? camposDetalhes : camposCadastro}
          initialValues={
            modalState.item
              ? {
                  ...itemToValues(modalState.item),
                  isVacinado: modalState.item.isVacinado ? 'Sim' : 'Não',
                  isCastrado: modalState.item.isCastrado ? 'Sim' : 'Não',
                }
              : {}
          }
          deleteMessage={`Deseja realmente excluir o animal "${modalState.item?.nome}"?`}
          onClose={fecharModal}
          onSubmit={salvarAnimal}
          onConfirmDelete={confirmarExclusao}
        />
      )}

      {salvando && <p>Salvando cadastro...</p>}
    </>
  );
}

export default MeusAnimais;
