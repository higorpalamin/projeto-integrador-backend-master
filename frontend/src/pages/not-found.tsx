import { useNavigate } from "react-router-dom";
import "../styles/pages/not-found-page.css";

function NotFound() {
  const navigate = useNavigate();

  function onHandleClick() {
    navigate("/");
  }

  return (
    <div className="container-not-found">
      <h1>Conteúdo não encontrado.</h1>
      <button className="button-return" onClick={onHandleClick}>Clique aqui para retornar</button>
    </div>
  );
}

export default NotFound;
