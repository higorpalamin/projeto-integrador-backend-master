import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PetCard from "../components/pet-card";
import SearchNav from "../components/search";
import "../styles/components/pet-card.css";
import type { EspecieFiltro } from "../types/pet-type";

function TodosAnimais() {
  const navigate = useNavigate();
  const [termo, setTermo] = useState("");
  const [regiao, setRegiao] = useState("");
  const [especie, setEspecie] = useState<EspecieFiltro>("Todos");

  return (
    <div className="container-petcard-main">
      <div className="container-cabecalho">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="button-cabecalho"
        >
          <ArrowLeft />
        </button>
        <div>
          <h1>Todos os animais disponíveis</h1>
          <p>
            Veja todos os animais cadastrados na plataforma e encontre seu novo
            companheiro.
          </p>
        </div>
      </div>

      <div style={{ marginBottom: "24px", height: "60px" }}>
        <SearchNav
          termo={termo}
          onTermoChange={setTermo}
          regiao={regiao}
          onRegiaoChange={setRegiao}
          especie={especie}
          onEspecieChange={setEspecie}
        />
      </div>

      <PetCard
        termo={termo}
        regiao={regiao}
        especie={especie}
        limite={Infinity}
      />
    </div>
  );
}

export default TodosAnimais;
