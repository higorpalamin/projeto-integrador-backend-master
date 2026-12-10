import { useContext, useState } from 'react';
import '../styles/components/form-adocao.css';
import { UsuarioLogadoContext } from '../contexts/authContext';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Pet } from '../types/pet-type';
import { adocoesService } from '../services/api';

function FormAdocao({ onFechar, pet }: { onFechar: () => void; pet: Pet }) {
  const [erroNoLogin, setErroNoLogin] = useState('');
  const [enviado, setEnviado] = useState(false);
  const context = useContext(UsuarioLogadoContext);
  const location = useLocation();
  const navigate = useNavigate();

  const [respostas, setRespostas] = useState({
    espacoAdequado: '',
    passeiosDiarios: '',
    filhosMenores: '',
    condicoesVeterinarias: '',
    justificativa: '',
  });

  function atualizarResposta(campo: string, valor: string) {
    setRespostas((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
    setErroNoLogin('');
  }

  async function enviarSolicitacao(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (Object.values(respostas).some((resposta) => resposta.trim() === '')) {
      setErroNoLogin('Preencha todas as perguntas antes de continuar.');
      return;
    }

    if (!context?.id || !context?.token) {
      setErroNoLogin('Sessão inválida. Faça login novamente.');
      return;
    }

    try {
      await adocoesService.criarSolicitacao(
        {
          idPet: pet.id,
          espacoAdequado: respostas.espacoAdequado === 'true',
          passeiosDiarios: respostas.passeiosDiarios === 'true',
          filhosMenores: respostas.filhosMenores === 'true',
          condicoesVeterinarias: respostas.condicoesVeterinarias === 'true',
          justificativa: respostas.justificativa.trim(),
        },
        context.token,
      );

      setEnviado(true);
    } catch (error) {
      setErroNoLogin(
        error instanceof Error
          ? error.message
          : 'Não foi possível enviar a solicitação.',
      );
    }
  }

  if (!context?.name) {
    return (
      <div className="container-card-adocao">
        <div className="box-card-container">
          <div className="box-card-header">
            <p className="title-box">Solicitação de adoção</p>

            <button type="button" className="btn-fechar" onClick={onFechar}>
              x
            </button>
          </div>

          <hr />

          <div
            className="box-card-body"
            style={{ gap: '12px', padding: '16px 0' }}
          >
            <p>Realize o login para solicitar uma adoção.</p>
            <button
              type="button"
              className="btn-enviar"
              onClick={() =>
                navigate('/login', {
                  state: {
                    from: location.pathname,
                    continuarAdocao: true,
                  },
                })
              }
            >
              Fazer Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (enviado) {
    return (
      <div className="container-card-adocao">
        <div className="box-card-container">
          <div className="box-card-header">
            <p className="title-box">Solicitação enviada!</p>
            <button type="button" className="btn-fechar" onClick={onFechar}>
              x
            </button>
          </div>
          <hr />
          <div
            className="box-card-body"
            style={{ gap: '12px', padding: '16px 0' }}
          >
            <p>
              Sua solicitação de adoção para <strong>{pet.title}</strong> foi
              registrada e já pode ser acompanhada no seu painel.
            </p>
          </div>
          <div className="box-card-footer">
            <button
              type="button"
              className="btn-enviar"
              onClick={() => navigate('/')}
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-card-adocao">
      <form className="box-card-container" onSubmit={enviarSolicitacao}>
        <div className="box-card-header">
          <p className="title-box">Solicitação de adoção</p>
          <button type="button" className="btn-fechar" onClick={onFechar}>
            x
          </button>
        </div>
        <hr />
        <div className="box-card-body">
          <div className="identificacao-pet">
            <strong>{pet.title}</strong> • {pet.especie} ({pet.raca}) — Porte{' '}
            {pet.porte} • {pet.cidade}
          </div>
          <div className="container-perguntas">
            <p>
              1. Você tem espaço e rotina adequados para um animal de porte{' '}
              {pet.porte.toLowerCase()}?
            </p>
            <div className="container-radios">
              <div className="radio-input">
                <input
                  type="radio"
                  id="opcao1.1"
                  name="grupo1"
                  value="true"
                  className="input-radio"
                  onChange={(e) =>
                    atualizarResposta('espacoAdequado', e.target.value)
                  }
                />
                <label htmlFor="opcao1.1">Sim</label>
              </div>

              <div className="radio-input">
                <input
                  type="radio"
                  id="opcao2.1"
                  name="grupo1"
                  value="false"
                  className="input-radio"
                  onChange={(e) =>
                    atualizarResposta('espacoAdequado', e.target.value)
                  }
                />
                <label htmlFor="opcao2.1">Não</label>
              </div>
            </div>
          </div>
          <div className="container-perguntas">
            <p>
              2. Você consegue se comprometer com passeios diários regulares?
            </p>
            <div className="container-radios">
              <div className="radio-input">
                <input
                  type="radio"
                  id="opcao1.2"
                  name="grupo2"
                  value="true"
                  className="input-radio"
                  onChange={(e) =>
                    atualizarResposta('passeiosDiarios', e.target.value)
                  }
                />
                <label htmlFor="opcao1.2">Sim</label>
              </div>

              <div className="radio-input">
                <input
                  type="radio"
                  id="opcao2.2"
                  name="grupo2"
                  value="false"
                  className="input-radio"
                  onChange={(e) =>
                    atualizarResposta('passeiosDiarios', e.target.value)
                  }
                />
                <label htmlFor="opcao2.2">Não</label>
              </div>
            </div>
          </div>
          <div className="container-perguntas">
            <p>3. Tem filhos menores de 12 anos em casa?</p>
            <div className="container-radios">
              <div className="radio-input">
                <input
                  type="radio"
                  id="opcao1.3"
                  name="grupo3"
                  value="true"
                  className="input-radio"
                  onChange={(e) =>
                    atualizarResposta('filhosMenores', e.target.value)
                  }
                />
                <label htmlFor="opcao1.3">Sim</label>
              </div>

              <div className="radio-input">
                <input
                  type="radio"
                  id="opcao2.3"
                  name="grupo3"
                  value="false"
                  className="input-radio"
                  onChange={(e) =>
                    atualizarResposta('filhosMenores', e.target.value)
                  }
                />
                <label htmlFor="opcao2.3">Não</label>
              </div>
            </div>
          </div>
          <div className="container-perguntas">
            <p>
              4. Você tem condições de arcar com os custos veterinários
              (consultas, vacinas, emergências)?
            </p>
            <div className="container-radios">
              <div className="radio-input">
                <input
                  type="radio"
                  id="opcao1.4"
                  name="grupo4"
                  value="true"
                  className="input-radio"
                  onChange={(e) =>
                    atualizarResposta('condicoesVeterinarias', e.target.value)
                  }
                />
                <label htmlFor="opcao1.4">Sim</label>
              </div>

              <div className="radio-input">
                <input
                  type="radio"
                  id="opcao2.4"
                  name="grupo4"
                  value="false"
                  className="input-radio"
                  onChange={(e) =>
                    atualizarResposta('condicoesVeterinarias', e.target.value)
                  }
                />
                <label htmlFor="opcao2.4">Não</label>
              </div>
            </div>
          </div>
          <div className="container-perguntas">
            <p>5. Por que você quer adotar {pet.title}? Conte-nos.</p>
            <textarea
              name="descricao"
              id="descricao"
              placeholder="Digite aqui..."
              className="textarea"
              rows={5}
              cols={40}
              maxLength={500}
              value={respostas.justificativa}
              onChange={(e) =>
                atualizarResposta('justificativa', e.target.value)
              }
            />
          </div>
        </div>
        <div className="box-card-footer">
          {erroNoLogin && <p className="erro-no-login">{erroNoLogin}</p>}

          <button type="submit" className="btn-enviar">
            Enviar
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormAdocao;
