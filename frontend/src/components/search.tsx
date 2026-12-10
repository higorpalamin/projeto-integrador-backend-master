import { useState } from 'react';
import { Cat, Dog, MapPin, Search, Menu, X } from 'lucide-react';
import '../styles/components/search.css';
import type { EspecieFiltro } from '../types/pet-type';

interface SearchNavProps {
  termo: string;
  onTermoChange: (valor: string) => void;
  regiao: string;
  onRegiaoChange: (valor: string) => void;
  especie: EspecieFiltro;
  onEspecieChange: (valor: EspecieFiltro) => void;
}

function SearchNav({
  termo,
  onTermoChange,
  regiao,
  onRegiaoChange,
  especie,
  onEspecieChange,
}: SearchNavProps) {
  const [menuAberto, setMenuAberto] = useState(false);

  function selecionarEspecie(valor: EspecieFiltro) {
    onEspecieChange(valor);
    setMenuAberto(false);
  }

  return (
    <div className="container-search">
      {/* Pesquisa por nome ou raça */}
      <div className="wrapper-name">
        <Search size={18} />

        <input
          type="text"
          placeholder="Busque por nome ou raça..."
          name="search"
          className="input-name"
          value={termo}
          onChange={(e) => onTermoChange(e.target.value)}
        />
      </div>

      {/* Botão hambúrguer: aparece somente no celular */}
      <button
        type="button"
        className="button-menu-search"
        onClick={() => setMenuAberto((estado) => !estado)}
        aria-label={menuAberto ? 'Fechar filtros' : 'Abrir filtros'}
        aria-expanded={menuAberto}
      >
        {menuAberto ? <X size={23} /> : <Menu size={23} />}
        <span>Filtros</span>
      </button>

      {/* Filtros */}
      <div className={`search-filters ${menuAberto ? 'open' : ''}`}>
        <div className="wrapper-region">
          <MapPin size={18} />

          <input
            type="text"
            placeholder="Região / Cidade"
            className="input-region"
            value={regiao}
            onChange={(e) => onRegiaoChange(e.target.value)}
          />
        </div>

        <button
          type="button"
          className={`button-filter ${especie === 'Todos' ? 'active' : ''}`}
          onClick={() => selecionarEspecie('Todos')}
        >
          Todos
        </button>

        <button
          type="button"
          className={`button-filter ${especie === 'Canina' ? 'active' : ''}`}
          onClick={() => selecionarEspecie('Canina')}
        >
          <Dog size={18} />
          Cão
        </button>

        <button
          type="button"
          className={`button-filter ${especie === 'Felina' ? 'active' : ''}`}
          onClick={() => selecionarEspecie('Felina')}
        >
          <Cat size={18} />
          Gatos
        </button>
      </div>
    </div>
  );
}

export default SearchNav;
