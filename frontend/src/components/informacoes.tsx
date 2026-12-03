import "../styles/components/informacoes.css";
import type { LucideIcon } from "lucide-react";


type Informacoes = {
  icon: LucideIcon;
  titulo: string;
  descricao: string;
  comparacao: string;
  variant: string;
};

function Informacoes({
  icon: Icon,
  titulo,
  descricao,
  comparacao,
  variant,
}: Informacoes) {
  return (
    <div className={`container-informacoes ${variant}`}>
      <div className="icon-informacoes">
        <Icon size={28} />
      </div>

      <div className="">
        <p className="title-informacoes">{titulo}</p>

        <p className="desc-informacoes">{descricao}</p>

        <p className="cta-informacoes">{comparacao}</p>
      </div>
    </div>
  );
}

export default Informacoes;
