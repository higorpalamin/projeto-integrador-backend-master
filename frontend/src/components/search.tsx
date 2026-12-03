import { Cat, Dog, MapPin, Search } from "lucide-react";
import "../styles/components/search.css";
import type { EspecieFiltro } from "../types/pet-type";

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
  return (
    <div className="container-search">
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
        className={`button-all ${especie === "Todos" ? "active" : ""}`}
        onClick={() => onEspecieChange("Todos")}
      >
        Todos
      </button>
      <button
        type="button"
        className={`button-dog ${especie === "Canina" ? "active" : ""}`}
        onClick={() => onEspecieChange("Canina")}
      >
        <Dog size={18} />
        Cão
      </button>
      <button
        type="button"
        className={`button-cat ${especie === "Felina" ? "active" : ""}`}
        onClick={() => onEspecieChange("Felina")}
      >
        <Cat size={18} />
        Gatos
      </button>
    </div>
  );
}

export default SearchNav;
