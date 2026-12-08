import { useState, type FormEvent } from 'react';
import '../styles/pages/register-page.css';
import { useNavigate } from 'react-router-dom';
import {
  aplicarMascaraCNPJ,
  aplicarMascaraCPF,
  aplicarMascaraTelefone,
  authService,
} from '../services/api';
import MensagemToast from '../components/mensagem-toast';

function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [mensagemSucesso, setMensagemSucesso] = useState('');
  const [tipoCadastro, setTipoCadastro] = useState<'USUARIO' | 'ONG'>(
    'USUARIO',
  );
  const [erro, setErro] = useState('');

  const [userForm, setUserForm] = useState({
    nome: '',
    email: '',
    password: '',
    confirmPassword: '',
    cpf: '',
    nasc: '',
    celular: '',
  });

  const [ongForm, setOngForm] = useState({
    nomeOng: '',
    razaoOng: '',
    cnpj: '',
    emailOng: '',
    passwordOng: '',
    confirmPasswordOng: '',
    celular: '',
    cidade: '',
    endereco: '',
  });

  function signinPage() {
    navigate('/login');
  }

  function trocarTipo(tipo: 'USUARIO' | 'ONG') {
    setTipoCadastro(tipo);
    setErro('');
    setMensagemSucesso('');
  }

  async function handleUserSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro('');
    setMensagemSucesso('');

    if (
      !userForm.nome.trim() ||
      !userForm.email.trim() ||
      !userForm.password ||
      !userForm.cpf.trim() ||
      !userForm.nasc ||
      !userForm.celular.trim()
    ) {
      setErro('Preencha todos os campos para continuar.');
      return;
    }

    if (userForm.password.length < 6) {
      setErro('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    if (userForm.password !== userForm.confirmPassword) {
      setErro('As senhas não coincidem.');
      return;
    }

    try {
      setLoading(true);

      const resultado = await authService.cadastrarUsuario({
        nome: userForm.nome.trim(),
        email: userForm.email.trim(),
        senha: userForm.password,
        confirmarSenha: userForm.confirmPassword,
        cpf: userForm.cpf,
        dataNascimento: userForm.nasc,
        telefone: userForm.celular,
      });

      console.log('Cadastro realizado:', resultado);

      setMensagemSucesso(
        'Cadastro realizado com sucesso! Redirecionando para o login...',
      );

      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (erro) {
      setErro(
        erro instanceof Error
          ? erro.message
          : 'Não foi possível realizar o cadastro.',
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleOngSubmit(e: FormEvent) {
    e.preventDefault();

    setErro('');
    setMensagemSucesso('');

    if (
      !ongForm.nomeOng ||
      !ongForm.razaoOng ||
      !ongForm.cnpj ||
      !ongForm.emailOng ||
      !ongForm.passwordOng ||
      !ongForm.confirmPasswordOng ||
      !ongForm.celular ||
      !ongForm.cidade ||
      !ongForm.endereco
    ) {
      setErro('Preencha todos os campos obrigatórios.');
      return;
    }

    if (ongForm.passwordOng.length < 6) {
      setErro('A senha deve possuir pelo menos 6 caracteres.');
      return;
    }

    if (ongForm.passwordOng !== ongForm.confirmPasswordOng) {
      setErro('As senhas não coincidem.');
      return;
    }

    try {
      setLoading(true);

      const resultado = await authService.cadastrarOng({
        nome: ongForm.nomeOng,
        razaoSocial: ongForm.razaoOng,
        cnpj: ongForm.cnpj,
        email: ongForm.emailOng,
        senha: ongForm.passwordOng,
        confirmarSenha: ongForm.confirmPasswordOng,
        telefone: ongForm.celular,
        cidade: ongForm.cidade,
        endereco: ongForm.endereco,
      });

      console.log('ONG cadastrada:', resultado);

      setMensagemSucesso(
        'ONG cadastrada com sucesso! Redirecionando para o login...',
      );

      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível realizar o cadastro.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-register">
      <div>
        <h3>Criar Cadastro</h3>
      </div>
      <div className="menu-toggle-container">
        <button
          type="button"
          className={
            tipoCadastro === 'USUARIO' ? 'signup-button' : 'login-button'
          }
          onClick={() => trocarTipo('USUARIO')}
        >
          Usuário
        </button>
        <button
          type="button"
          className={tipoCadastro === 'ONG' ? 'signup-button' : 'login-button'}
          onClick={() => trocarTipo('ONG')}
        >
          Ong
        </button>
      </div>
      <div className="register-messages">
        <MensagemToast
          mensagem={mensagemSucesso}
          tipo="sucesso"
          onFechar={() => setMensagemSucesso('')}
        />

        <MensagemToast
          mensagem={erro}
          tipo="erro"
          onFechar={() => setErro('')}
        />
      </div>

      {tipoCadastro === 'USUARIO' && (
        <form className="form-container-register" onSubmit={handleUserSubmit}>
          <p>Usuário</p>
          <input
            type="text"
            name="nome"
            placeholder="Nome"
            className="input-element-register"
            value={userForm.nome}
            onChange={(e) =>
              setUserForm((prev) => ({ ...prev, nome: e.target.value }))
            }
          />
          <input
            type="email"
            name="email"
            placeholder="E-mail"
            className="input-element-register"
            value={userForm.email}
            onChange={(e) =>
              setUserForm((prev) => ({ ...prev, email: e.target.value }))
            }
          />
          <div className="container-password">
            <input
              type="password"
              name="password"
              placeholder="Senha"
              className="input-element-register"
              value={userForm.password}
              onChange={(e) =>
                setUserForm((prev) => ({ ...prev, password: e.target.value }))
              }
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirmar Senha"
              className="input-element-register"
              value={userForm.confirmPassword}
              onChange={(e) =>
                setUserForm((prev) => ({
                  ...prev,
                  confirmPassword: e.target.value,
                }))
              }
            />
          </div>
          <input
            type="text"
            name="cpf"
            placeholder="CPF (000.000.000-00)"
            className="input-element-register"
            value={userForm.cpf}
            maxLength={14}
            inputMode="numeric"
            onChange={(e) =>
              setUserForm((prev) => ({
                ...prev,
                cpf: aplicarMascaraCPF(e.target.value),
              }))
            }
          />
          <input
            type="date"
            name="nasc"
            placeholder="Data Nascimento (dd/mm/aaaa)"
            className="input-date-register"
            value={userForm.nasc}
            onChange={(e) =>
              setUserForm((prev) => ({ ...prev, nasc: e.target.value }))
            }
          />
          <input
            type="tel"
            name="celular"
            placeholder="Celular (00) 00000-0000"
            className="input-element-register"
            value={userForm.celular}
            maxLength={15}
            inputMode="numeric"
            onChange={(e) =>
              setUserForm((prev) => ({
                ...prev,
                celular: aplicarMascaraTelefone(e.target.value),
              }))
            }
          />

          <div className="singin-container">
            <button type="submit" className="singin-button" disabled={loading}>
              {loading ? 'Cadastrando...' : 'Continuar'}
            </button>
          </div>
        </form>
      )}

      {tipoCadastro === 'ONG' && (
        <form className="form-container-register" onSubmit={handleOngSubmit}>
          <p>Ong</p>

          <input
            type="text"
            name="nomeOng"
            placeholder="Nome da ONG"
            className="input-element-register"
            value={ongForm.nomeOng}
            onChange={(e) =>
              setOngForm((prev) => ({ ...prev, nomeOng: e.target.value }))
            }
          />

          <input
            type="text"
            name="razaoOng"
            placeholder="Razão Social"
            className="input-element-register"
            value={ongForm.razaoOng}
            onChange={(e) =>
              setOngForm((prev) => ({ ...prev, razaoOng: e.target.value }))
            }
          />

          <input
            type="text"
            name="cnpj"
            placeholder="00.000.000/0000-00"
            className="input-element-register"
            value={ongForm.cnpj}
            maxLength={18}
            inputMode="numeric"
            onChange={(e) =>
              setOngForm((prev) => ({
                ...prev,
                cnpj: aplicarMascaraCNPJ(e.target.value),
              }))
            }
          />

          <input
            type="email"
            name="emailOng"
            placeholder="E-mail da ONG"
            className="input-element-register"
            value={ongForm.emailOng}
            onChange={(e) =>
              setOngForm((prev) => ({ ...prev, emailOng: e.target.value }))
            }
          />

          <div className="container-password">
            <input
              type="password"
              name="passwordOng"
              placeholder="Senha"
              className="input-element-register"
              value={ongForm.passwordOng}
              onChange={(e) =>
                setOngForm((prev) => ({
                  ...prev,
                  passwordOng: e.target.value,
                }))
              }
            />

            <input
              type="password"
              name="confirmPasswordOng"
              placeholder="Confirmar Senha"
              className="input-element-register"
              value={ongForm.confirmPasswordOng}
              onChange={(e) =>
                setOngForm((prev) => ({
                  ...prev,
                  confirmPasswordOng: e.target.value,
                }))
              }
            />
          </div>

          <input
            type="text"
            name="celular"
            placeholder="(00) 00000-0000"
            className="input-element-register"
            value={ongForm.celular}
            maxLength={15}
            inputMode="numeric"
            onChange={(e) =>
              setOngForm((prev) => ({
                ...prev,
                celular: aplicarMascaraTelefone(e.target.value),
              }))
            }
          />

          <input
            type="text"
            name="cidade"
            placeholder="Cidade"
            className="input-element-register"
            value={ongForm.cidade}
            onChange={(e) =>
              setOngForm((prev) => ({ ...prev, cidade: e.target.value }))
            }
          />

          <input
            type="text"
            name="endereco"
            placeholder="Endereço"
            className="input-element-register"
            value={ongForm.endereco}
            onChange={(e) =>
              setOngForm((prev) => ({ ...prev, endereco: e.target.value }))
            }
          />

          {erro && (
            <p className="erro-no-login" role="alert">
              {erro}
            </p>
          )}

          <button type="submit" className="singin-button" disabled={loading}>
            {loading ? 'Cadastrando...' : 'Continuar'}
          </button>
        </form>
      )}
      <div>
        <p>Já tem um cadastro?</p>
        <button type="button" onClick={signinPage}>
          Faça login!
        </button>
      </div>
    </div>
  );
}

export default Register;
