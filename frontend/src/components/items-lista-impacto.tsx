import "../styles/components/items-lista-impacto.css";

type ItemListaImpactoProps = {
  numeros: string;
  desc: string;
  variant: string;
};

function ItemListaImpacto({ numeros, desc, variant }: ItemListaImpactoProps) {
  return (
    <div className="lista-impacto">
      <div className="colum">
        <span className={`span ${variant}`}>{numeros}</span>
        {desc}
      </div>
    </div>
  );
}

export default ItemListaImpacto;
