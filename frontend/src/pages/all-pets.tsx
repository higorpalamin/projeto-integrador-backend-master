import { useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PetCard from '../components/pet-card';
import SearchNav from '../components/search';
import '../styles/pages/all-pets.css';
import type { EspecieFiltro } from '../types/pet-type';

function TodosAnimais() {
  const navigate = useNavigate();

  const [termo, setTermo] = useState('');
  const [regiao, setRegiao] = useState('');
  const [especie, setEspecie] = useState<EspecieFiltro>('Todos');

  return (
    <main className="all-pets-page">
      <button
        type="button"
        onClick={() => navigate('/')}
        className="all-pets-back"
        aria-label="Voltar para página inicial"
      >
        <ArrowLeft size={20} />
        <span>Voltar</span>
      </button>

      <section className="all-pets-content">
        <div className="all-pets-section-heading">
          <div>
            <h2>Conheça todos os nossos animais</h2>
            <p>
              Utilize os filtros para encontrar um companheiro que combine com
              você.
            </p>
          </div>
        </div>

        <div className="all-pets-search">
          <div className="all-pets-search-heading">
            <Search size={19} />
            <span>Encontre seu companheiro</span>
          </div>

          <SearchNav
            termo={termo}
            onTermoChange={setTermo}
            regiao={regiao}
            onRegiaoChange={setRegiao}
            especie={especie}
            onEspecieChange={setEspecie}
          />
        </div>

        <div className="all-pets-results">
          <PetCard
            termo={termo}
            regiao={regiao}
            especie={especie}
            limite={Infinity}
          />
        </div>
      </section>
    </main>
  );
}

export default TodosAnimais;
