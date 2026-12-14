import { useState } from 'react';
import Donations from '../components/donations';
import PetCard from '../components/pet-card';
import SearchNav from '../components/search';
import '../styles/pages/home-page.css';
import type { EspecieFiltro } from '../types/pet-type';
import Footer from '../components/footer';

function Home() {
  const [termo, setTermo] = useState('');
  const [regiao, setRegiao] = useState('');
  const [especie, setEspecie] = useState<EspecieFiltro>('Todos');

  return (
    <>
      <div className="container-home">
        <div className="hero">
          <img
            src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1400&h=450&fit=crop&auto=format"
            alt="Cão e gato juntos"
            className="banner-img"
          />
        </div>

        <div className="search">
          <SearchNav
            termo={termo}
            onTermoChange={setTermo}
            regiao={regiao}
            onRegiaoChange={setRegiao}
            especie={especie}
            onEspecieChange={setEspecie}
          />
        </div>

        {/* cards dos pets */}
        <div className="container-cards">
          <PetCard termo={termo} regiao={regiao} especie={especie} limite={6} />
        </div>

        <div className="container-donations">
          <Donations />
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Home;
