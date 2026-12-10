import { useEffect, useState } from 'react';
import { MapPin, User } from 'lucide-react';
import '../styles/components/pet-card.css';
import { useNavigate } from 'react-router-dom';
import type { EspecieFiltro, Pet } from '../types/pet-type';
import { petsService } from '../services/api';

interface PetCardProps {
  termo?: string;
  regiao?: string;
  especie?: EspecieFiltro;
  limite?: number;
}

function PetCard({
  termo = '',
  regiao = '',
  especie = 'Todos',
  limite = 6,
}: PetCardProps) {
  const navigate = useNavigate();

  const [pets, setPets] = useState<Pet[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarPets() {
      try {
        setCarregando(true);
        setErro('');

        const dados = await petsService.listar();

        setPets(dados);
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

    carregarPets();
  }, []);

  const petsFiltrados = petsService.filtrar(pets, {
    termo,
    regiao,
    especie,
  });

  const petsVisiveis = Number.isFinite(limite)
    ? petsFiltrados.slice(0, limite)
    : petsFiltrados;

  function onHandleVerDetalhes(pet: Pet) {
    navigate(`/pet/${pet.id}`);
  }

  if (carregando) {
    return (
      <div className="container-petcard">
        <p className="paragrafo">Carregando animais disponíveis...</p>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="container-petcard">
        <p className="paragrafo">{erro}</p>
      </div>
    );
  }

  return (
    <>
      <div>
        <p className="paragrafo">
          {petsFiltrados.length}{' '}
          {petsFiltrados.length === 1
            ? 'animal disponível para adoção.'
            : 'animais estão disponíveis para adoção.'}
        </p>
      </div>

      {petsVisiveis.length === 0 ? (
        <div className="container-petcard">
          <p className="paragrafo">
            Nenhum animal encontrado com os filtros selecionados.
          </p>
        </div>
      ) : (
        <div className="container-petcard">
          {petsVisiveis.map((pet) => (
            <div key={pet.id} className="container-map">
              <div className="container-foto">
                <img
                  src={pet.image}
                  alt={pet.title}
                  className="pet-image"
                  loading="lazy"
                />

                <span className="pet-status">Disponível</span>
                <span className="pet-name">{pet.title}</span>
              </div>

              <div className="pet-content">
                {/* Informações principais */}
                <div className="pet-info">
                  <div className="pet-info-principal">
                    <span>{pet.especie}</span>
                    <span>{pet.raca}</span>
                    <span>{pet.sexo}</span>
                  </div>

                  <span className="pet-idade">
                    {pet.idade} {String(pet.idade) === '1' ? 'ano' : 'anos'}
                  </span>
                </div>

                {/* Características */}
                <div className="container-third">
                  <span className="badge">
                    {pet.isVacinado ? 'Vacinado' : 'Não vacinado'}
                  </span>

                  <span className="badge">
                    {pet.isCastrado ? 'Castrado' : 'Não castrado'}
                  </span>

                  <span className="badge">Porte {pet.porte}</span>
                </div>

                {/* Localização e responsável */}
                <div className="pet-responsavel">
                  <div>
                    <MapPin size={16} />
                    <span>{pet.cidade}</span>
                  </div>

                  <div>
                    <User size={16} />
                    <span>{pet.responsavel}</span>
                  </div>
                </div>

                {/* Botão */}
                <div className="container-button">
                  <button
                    type="button"
                    className="button"
                    onClick={() => onHandleVerDetalhes(pet)}
                  >
                    Ver detalhes
                  </button>
                </div>
              </div>
            </div>
          ))}

          {Number.isFinite(limite) && petsFiltrados.length > limite && (
            <button
              type="button"
              className="button-ver-mais"
              onClick={() => navigate('/allpets')}
            >
              Ver todos
            </button>
          )}
        </div>
      )}
    </>
  );
}

export default PetCard;
