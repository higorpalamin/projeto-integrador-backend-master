import { useState } from "react";
import { Stethoscope, Syringe, Utensils } from "lucide-react";
import "../styles/components/donations.css";
import Informacoes from "./informacoes";
import ItemListaImpacto from "./items-lista-impacto";

const CHAVE_PIX = "sauve_uma_pata@email.com";

function Donations() {
  const [copiado, setCopiado] = useState(false);

  const dadosInformacoes = [
    {
      icon: Utensils,
      titulo: "Alimentação",
      descricao: "Ração, sachês e suplementos para todos os animais do abrigo.",
      comparacao: "R$ 50 alimenta um animal por um mês",
      variant: "green",
    },
    {
      icon: Stethoscope,
      titulo: "Cuidados Médicos",
      descricao: "Consultas, medicamentos e tratamentos veterinários.",
      comparacao: "R$ 50 cobre 1 consulta veterinária",
      variant: "orange",
    },
    {
      icon: Syringe,
      titulo: "Vacinas",
      descricao: "Vacinação antirrábica, V8, V10 e tratamentos antipulgas.",
      comparacao: "R$ 30 cobre 1 dose de vacina completa.",
      variant: "purple",
    },
  ];

  const listaImpacto = [
    {
      numeros: "847",
      desc: "Animais resgatados",
      variant: "green",
    },
    {
      numeros: "612",
      desc: "Adoções realizadas",
      variant: "orange",
    },
    {
      numeros: "2.4k",
      desc: "Doadores ativos",
      variant: "purple",
    },
  ];

  async function copiarChavePix() {
    try {
      await navigator.clipboard.writeText(CHAVE_PIX);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <div className="donations-container">
      <div className="header">
        <p className="title">Doe & Transforme</p>
        <p className="sub-title">Sua doação salva vidas reais</p>
        <p className="info">
          100% dos recursos são destinados diretamente ao cuidado dos animais
          resgatados.
        </p>
      </div>

      <div className="container-qrcode">
        <div className="card-qrcode">
          <p className="pix">Doe via PIX</p>
          <div className="qrcode">QR CODE</div>
          <p className="escanear">Escaneie o QR Code ou copie a chave:</p>
          <div className="label">
            <p>{CHAVE_PIX}</p>
            <button
              type="button"
              className="button-copiar"
              onClick={copiarChavePix}
            >
              {copiado ? "Copiado!" : "Copiar"}
            </button>
          </div>
          <p className="escanear">CNPJ: 12.123.123/0001-12</p>
        </div>
        <div className="container-infos">
          {dadosInformacoes.map((item, index) => (
            <Informacoes
              key={index}
              icon={item.icon}
              titulo={item.titulo}
              descricao={item.descricao}
              comparacao={item.comparacao}
              variant={item.variant}
            />
          ))}
        </div>
      </div>

      <div className="container-impacto">
        <p className="title-impacto">Nosso impacto em 2026</p>

        <div className="lista-impacto">
          {listaImpacto.map((item) => (
            <ItemListaImpacto
              key={item.variant}
              numeros={item.numeros}
              desc={item.desc}
              variant={item.variant}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Donations;
