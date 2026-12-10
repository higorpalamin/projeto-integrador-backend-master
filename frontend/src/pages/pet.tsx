import { ArrowLeft, MapPin, User, Heart, ShieldCheck } from 'lucide-react';
import '../styles/pages/pet-page.css';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import FormAdocao from '../components/form-adocao';
import { petsService } from '../services/api';
import type { Pet } from '../types/pet-type';

function PetPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  const [pet, setPet] = useState<Pet | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [formToggle, setFormToggle] = useState(false);

  useEffect(() => {
    async function carregarPet() {
      if (!id) {
        setErro('Identificador do animal não informado.');
        setCarregando(false);
        return;
      }

      try {
        setCarregando(true);
        setErro('');

        const dados = await petsService.buscarPorId(id);

        setPet(dados);
      } catch (error) {
        setErro(
          error instanceof Error
            ? error.message
            : 'Não foi possível carregar os dados do animal.',
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarPet();
  }, [id]);

  useEffect(() => {
    if (location.state?.abrirFormularioAdocao) {
      setFormToggle(true);

      navigate(location.pathname, {
        replace: true,
        state: null,
      });
    }
  }, [location, navigate]);

  if (carregando) {
    return (
      <div className="container-petpage">
        <p className="paragrafo">Carregando informações do animal...</p>
      </div>
    );
  }

  if (erro || !pet) {
    return (
      <div className="container-petpage">
        <div className="container-cabecalho">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="button-cabecalho"
          >
            <ArrowLeft />
          </button>

          <div>
            <h1>Animal não encontrado</h1>
            <p>
              {erro ||
                'Não localizamos um animal com o identificador informado.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="container-petpage">
        <div className="container-cabecalho">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="button-cabecalho"
          >
            <ArrowLeft />
          </button>

          <div>
            <h1>Detalhes do pet</h1>
            <p>Veja todas as informações cadastradas na plataforma.</p>
          </div>
        </div>

        <div className="container-body-petpage">
          {/* Imagem do pet */}
          <div className="container-foto-pet">
            <img src={pet.image} alt={pet.title} className="foto-pet" />
          </div>

          {/* Informações */}
          <div className="informacoes-pet">
            <div className="pet-cabecalho">
              <div>
                <span className="pet-subtitulo">CONHEÇA NOSSO AMIGUINHO</span>
                <h2 className="nome-pet">{pet.title}</h2>
                <p className="pet-descricao-curta">
                  {pet.especie} · {pet.raca} · {pet.sexo}
                </p>
              </div>
            </div>

            {/* Saúde */}
            <div className="status-container">
              <div className="status-pet">
                <ShieldCheck size={17} />
                {pet.isVacinado ? 'Vacinado' : 'Não vacinado'}
              </div>

              <div className="status-pet">
                <Heart size={17} />
                {pet.isCastrado ? 'Castrado' : 'Não castrado'}
              </div>
            </div>

            {/* Características */}
            <div className="secao-informacoes">
              <h3>Informações do pet</h3>

              <div className="body-informacoes-pet">
                <div className="badge-pet">
                  <p className="tipo-informacao">ESPÉCIE</p>
                  <p className="informacao-pet">{pet.especie}</p>
                </div>

                <div className="badge-pet">
                  <p className="tipo-informacao">RAÇA</p>
                  <p className="informacao-pet">{pet.raca}</p>
                </div>

                <div className="badge-pet">
                  <p className="tipo-informacao">SEXO</p>
                  <p className="informacao-pet">{pet.sexo}</p>
                </div>

                <div className="badge-pet">
                  <p className="tipo-informacao">IDADE</p>
                  <p className="informacao-pet">{pet.idade}</p>
                </div>

                <div className="badge-pet">
                  <p className="tipo-informacao">PORTE</p>
                  <p className="informacao-pet">{pet.porte}</p>
                </div>
              </div>
            </div>

            {/* Responsável */}
            <div className="secao-informacoes">
              <h3>Onde encontrar</h3>

              <div className="pet-responsavel">
                <div>
                  <MapPin size={18} />
                  <span>{pet.cidade}</span>
                </div>

                <div>
                  <User size={18} />
                  <span>{pet.responsavel}</span>
                </div>
              </div>
            </div>

            {/* Descrição */}
            {pet.desc && (
              <div className="secao-informacoes descricao-pet">
                <h3>Sobre o pet</h3>
                <p>{pet.desc}</p>
              </div>
            )}

            {/* Interesse */}
            <div className="container-button-interesse">
              <button
                type="button"
                className="button-interesse"
                onClick={() => setFormToggle(true)}
              >
                <Heart size={19} />
                Tenho interesse em adotar
              </button>

              <p className="texto-interesse">
                Dê uma chance para esse amiguinho encontrar um lar!
              </p>
            </div>
          </div>
        </div>
      </div>

      {formToggle && (
        <FormAdocao onFechar={() => setFormToggle(false)} pet={pet} />
      )}
    </>
  );
}

export default PetPage;
