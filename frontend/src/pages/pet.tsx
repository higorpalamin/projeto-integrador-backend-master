import { ArrowLeft } from "lucide-react";
import "../styles/pages/pet-page.css";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import FormAdocao from "../components/form-adocao";
import { petsService } from "../services/api";

function PetPage() {
  const { id } = useParams();
  const [formToggle, setFormToggle] = useState(false);

  const navigate = useNavigate();
  const pet = petsService.buscarPorId(id);

  if (!pet) {
    return (
      <div className="container-petpage">
        <div className="container-cabecalho">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="button-cabecalho"
          >
            <ArrowLeft />
          </button>
          <div>
            <h1>Animal não encontrado</h1>
            <p>Não localizamos um animal com o identificador informado.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="container-petpage">
        <div className="container-cabecalho">
          {/* cabeçalho */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="button-cabecalho"
          >
            <ArrowLeft />
          </button>
          <div>
            <h1>Detalhes do pet</h1>
            <p>
              Veja todas as informações que estão cadastradas na plataforma.
            </p>
          </div>
        </div>

        <div className="container-body-petpage">
          <p className="nome-pet">{pet.title}</p>
          <div className="container-foto-pet">
            <img src={pet.image} alt={pet.title} className="foto-pet" />
          </div>
          <div className="informacoes-pet">
            {/* informações do pet */}
            <div className="container-informacoes-pet">
              <div className="status-container">
                <div className="status-pet">
                  {pet.isVacinado ? "Vacinado" : "Não vacinado"}
                </div>
                <div className="status-pet">
                  {pet.isCastrado ? "Castrado" : "Não castrado"}
                </div>
                <div className="status-pet">
                  {pet.isVermifugado ? "Vermifugado" : "Não vermifugado"}
                </div>
              </div>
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
              <div className="body-informacoes-pet">
                <div className="badge-pet">
                  <p className="tipo-informacao">RESPONSÁVEL</p>
                  <p className="informacao-pet">{pet.responsavel}</p>
                </div>
                <div className="badge-pet">
                  <p className="tipo-informacao">CIDADE</p>
                  <p className="informacao-pet">{pet.cidade}</p>
                </div>
                <div className="badge-pet">
                  <p className="tipo-informacao">ESTADO</p>
                  <p className="informacao-pet">{pet.estado}</p>
                </div>
              </div>
              {pet.desc && <p>{pet.desc}</p>}
              <div className="container-button-interesse">
                <button
                  type="button"
                  className="button-interesse"
                  onClick={() => setFormToggle(true)}
                >
                  Tenho interesse
                </button>
              </div>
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
