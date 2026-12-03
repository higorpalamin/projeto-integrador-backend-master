import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3, PawPrint, TrendingUp } from "lucide-react";

const dadosEspecie = [
  { name: "Cães", value: 158, color: "#2a9d8f" },
  { name: "Gatos", value: 90, color: "#e76f51" },
];

const dadosAdocoesMensais = [
  { mes: "Jun", adocoes: 8 },
  { mes: "Jul", adocoes: 11 },
  { mes: "Ago", adocoes: 9 },
  { mes: "Set", adocoes: 14 },
  { mes: "Out", adocoes: 12 },
  { mes: "Nov", adocoes: 13 },
];

export default function RelatoriosAdmin() {
  const totalAnimais = dadosEspecie.reduce((acc, item) => acc + item.value, 0);

  return (
    <section className="management-page">
      <header className="management-header">
        <div>
          <span className="management-eyebrow">ADMINISTRAÇÃO DA PLATAFORMA</span>
          <h1>Relatórios</h1>
          <p>
            Acompanhe a distribuição de animais cadastrados e a evolução mensal
            de adoções (dados demonstrativos).
          </p>
        </div>
      </header>

      <div className="dashboard-bottom">
        <article className="panel chart-panel">
          <h2 className="panel-title">
            <PawPrint size={20} />
            Distribuição por espécie
          </h2>

          <div className="species-chart-content">
            <div className="donut-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dadosEspecie}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={4}
                  >
                    {dadosEspecie.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <div className="donut-center">
                <strong>{totalAnimais}</strong>
                <span>Animais</span>
              </div>
            </div>

            <div className="chart-legend">
              {dadosEspecie.map((item) => (
                <div className="legend-item" key={item.name}>
                  <span
                    className="legend-dot"
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}</span>
                  <span className="legend-value">{item.value} cadastrados</span>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="panel chart-panel" style={{ gridColumn: "span 2" }}>
          <h2 className="panel-title">
            <BarChart3 size={20} />
            Adoções concluídas por mês
          </h2>

          <div className="status-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dadosAdocoesMensais}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5efea" />
                <XAxis dataKey="mes" stroke="#68827d" />
                <YAxis stroke="#68827d" allowDecimals={false} />
                <Tooltip />
                <Bar
                  dataKey="adocoes"
                  name="Adoções"
                  fill="#2a9d8f"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="indicator-growth">
            <TrendingUp size={16} />
            67 adoções registradas nos últimos 6 meses
          </p>
        </article>
      </div>
    </section>
  );
}

