import { Link } from 'react-router-dom';
import { Heart, PawPrint } from 'lucide-react';
import '../styles/components/footer.css';

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-brand">
          <img
            src="/logo-escrito.png"
            alt="Salve uma Pata"
            className="footer-logo"
          />

          <p>
            Conectamos animais que precisam de um lar com pessoas dispostas a
            oferecer amor e cuidado.
          </p>
        </div>

        <div className="footer-links">
          <h3>Navegação</h3>
          <Link to="/">Início</Link>
          <Link to="/allpets">Encontrar um pet</Link>
          <Link to="/login">Entrar ou cadastrar</Link>
        </div>

        <div className="footer-purpose">
          <h3>Nosso propósito</h3>
          <p>
            Acreditamos que todo animal merece uma segunda chance, carinho e um
            lar seguro.
          </p>

          <span>
            Feito com <Heart size={15} fill="currentColor" /> para os animais.
          </span>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Salve uma Pata. Todos os direitos
          reservados.
        </p>

        <span>
          <PawPrint size={16} />
          Adote com responsabilidade.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
