import '../styles/pages/login-page.css';
import { useLocation, useNavigate } from 'react-router-dom';
import { useContext, useState, type FormEvent } from 'react';
import { UsuarioLogadoContext } from '../contexts/authContext';
import { authService } from '../services/api';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const context = useContext(UsuarioLogadoContext);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Informe e-mail e senha para entrar.');
      return;
    }

    try {
      setLoading(true);

      const resultado = await authService.login(email, password);

      context?.setUsuario({
        id: resultado.usuario.id,
        name: resultado.usuario.nome,
        email: resultado.usuario.email,
        foto: '',
        role: resultado.usuario.tipo,
        token: resultado.access_token,
      });

      const destino = location.state?.from || '/';

      navigate(destino, {
        replace: true,
        state: {
          abrirFormularioAdocao: location.state?.continuarAdocao ?? false,
        },
      });
    } catch (erro) {
      setError(
        erro instanceof Error ? erro.message : 'E-mail ou senha inválidos.',
      );
    } finally {
      setLoading(false);
    }
  }

  function signupPage() {
    navigate('/register');
  }

  return (
    <div className="container-login">
      <div>
        <h3>Faça seu Login</h3>
      </div>

      <form className="form-container-login" onSubmit={handleLogin}>
        <input
          type="email"
          name="email"
          placeholder="E-mail"
          className="input-element-login"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
        />

        <input
          type="password"
          name="password"
          placeholder="Senha"
          className="input-element-login"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
        />

        {error && (
          <p className="erro-no-login" role="alert">
            {error}
          </p>
        )}

        <div className="singin-container">
          <button className="singin-button" type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </div>
      </form>

      <div>
        <p>Ainda não tem uma conta?</p>
        <button type="button" onClick={signupPage}>
          Cadastre-se
        </button>
      </div>
    </div>
  );
}

export default Login;
