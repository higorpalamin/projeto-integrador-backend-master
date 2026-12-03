import type { Role } from "../types/usuario";

interface IndicadorItem {
  titulo: string;
  valor: number;
  descricao: string;
}

const indicadoresPorPerfil: Record<Role, IndicadorItem[]> = {
  ADM: [
    {
      titulo: "Animais cadastrados",
      valor: 248,
      descricao: "Total de animais na plataforma",
    },
    {
      titulo: "ONGs cadastradas",
      valor: 18,
      descricao: "Total de organizações cadastradas",
    },
    {
      titulo: "Adoções realizadas",
      valor: 67,
      descricao: "Adoções concluídas na plataforma",
    },
    {
      titulo: "Usuários ativos",
      valor: 342,
      descricao: "Total de usuários cadastrados",
    },
  ],

  USUARIO: [
    {
      titulo: "Solicitações realizadas",
      valor: 0,
      descricao: "Total de solicitações enviadas",
    },
    {
      titulo: "Adoções em andamento",
      valor: 0,
      descricao: "Solicitações em processo de adoção",
    },
    {
      titulo: "Adoções concluídas",
      valor: 0,
      descricao: "Animais adotados por você",
    },
  ],

  ONG: [
    {
      titulo: "Animais cadastrados",
      valor: 4,
      descricao: "Total de animais registrados pela ONG",
    },
    {
      titulo: "Animais disponíveis",
      valor: 2,
      descricao: "Animais aguardando adoção",
    },
    {
      titulo: "Solicitações recebidas",
      valor: 4,
      descricao: "Interessados em adotar seus animais",
    },
    {
      titulo: "Adoções realizadas",
      valor: 2,
      descricao: "Adoções concluídas pela organização",
    },
  ],
};

function IndicadoresDashboard({ role }: { role: Role }) {
  const indicadores = indicadoresPorPerfil[role];

  if (!indicadores) {
    return null;
  }

  return (
    <section className="indicators-grid">
      {indicadores.map((indicador) => (
        <article className="indicator-card" key={indicador.titulo}>
          <div className="indicator-info">
            <h3>{indicador.titulo}</h3>

            <strong>{indicador.valor}</strong>

            <p>{indicador.descricao}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

export default IndicadoresDashboard;
