import type { ReactNode } from 'react';
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  type LucideIcon,
  X,
  Check,
} from 'lucide-react';

import '../styles/pages/gerenciamento-admin.css';

export interface ManagementStat {
  label: string;
  value: number | string;
  icon?: LucideIcon;
}

export interface ManagementColumn<T> {
  key: keyof T & string;
  label: string;
  render?: (item: T) => ReactNode;
}

export interface ManagementRecord {
  id: number | string;
  status: string;
}

interface ManagementTableProps<T extends ManagementRecord> {
  title: string;
  description: string;
  eyebrow: string;
  buttonLabel?: string;
  onAdd?: () => void;
  stats: ManagementStat[];
  search: string;
  onSearch: (value: string) => void;
  filter: string;
  onFilter: (value: string) => void;
  filterOptions?: string[];
  columns: ManagementColumn<T>[];
  data: T[];
  onView: (item: T) => void;
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
  onApprove?: (item: T) => void;
  onReject?: (item: T) => void;
}

function getStatusVariant(status: string): 'active' | 'pending' | 'inactive' {
  if (
    status === 'Ativo' ||
    status === 'Disponível' ||
    status === 'Aprovada' ||
    status === 'Concluída' ||
    status === 'Adotado'
  ) {
    return 'active';
  }

  if (
    status === 'Pendente' ||
    status === 'Em andamento' ||
    status === 'Em processo' ||
    status === 'Em análise'
  ) {
    return 'pending';
  }

  return 'inactive';
}

export default function ManagementTable<T extends ManagementRecord>({
  title,
  description,
  eyebrow,
  buttonLabel,
  onAdd,
  stats,
  search,
  onSearch,
  filter,
  onFilter,
  filterOptions,
  columns,
  data,
  onView,
  onEdit,
  onDelete,
  onApprove,
  onReject,
}: ManagementTableProps<T>) {
  const filteredData = data.filter((item) => {
    const matchesSearch = search
      ? Object.values(item).some((value) =>
          String(value).toLowerCase().includes(search.toLowerCase()),
        )
      : true;

    const matchesFilter =
      !filter || filter === 'Todos' ? true : item.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <section className="management-page">
      <header className="management-header">
        <div>
          <span className="management-eyebrow">{eyebrow}</span>

          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        {onAdd && buttonLabel && (
          <button
            className="management-primary-button"
            onClick={onAdd}
            type="button"
          >
            <Plus size={19} />
            {buttonLabel}
          </button>
        )}
      </header>

      <section className="management-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article className="management-stat" key={stat.label}>
              {Icon && (
                <div className="management-stat-icon">
                  <Icon size={23} />
                </div>
              )}

              <div>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            </article>
          );
        })}
      </section>

      <section className="management-panel">
        <div className="management-toolbar">
          <div className="management-search">
            <Search size={18} />

            <input
              type="search"
              placeholder="Buscar..."
              value={search}
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>

          {filterOptions && filterOptions.length > 0 && (
            <div className="management-filter">
              <select value={filter} onChange={(e) => onFilter(e.target.value)}>
                {filterOptions.map((option) => (
                  <option key={option} value={option}>
                    {option === 'Todos' ? 'Todos os status' : option}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="management-table-wrapper">
          <table className="management-table">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column.key}>{column.label}</th>
                ))}
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <tr key={item.id}>
                    {columns.map((column) => (
                      <td key={column.key}>
                        {column.key === 'status' ? (
                          <span
                            className={`management-status ${getStatusVariant(
                              item.status,
                            )}`}
                          >
                            {item.status}
                          </span>
                        ) : column.render ? (
                          column.render(item)
                        ) : (
                          String(item[column.key] ?? '')
                        )}
                      </td>
                    ))}

                    <td>
                      <div className="management-actions">
                        <button
                          className="management-action-button"
                          title="Visualizar"
                          onClick={() => onView(item)}
                          type="button"
                        >
                          <Eye size={17} />
                        </button>

                        {onEdit && (
                          <button
                            className="management-action-button"
                            title="Editar"
                            onClick={() => onEdit(item)}
                            type="button"
                          >
                            <Pencil size={16} />
                          </button>
                        )}

                        {onDelete && (
                          <button
                            className="management-action-button delete"
                            title="Excluir"
                            onClick={() => onDelete(item)}
                            type="button"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}

                        {onApprove && (
                          <button
                            className="management-action-button"
                            title="Aprovar adoção"
                            onClick={() => onApprove(item)}
                            type="button"
                          >
                            <Check size={17} />
                          </button>
                        )}

                        {onReject && (
                          <button
                            className="management-action-button delete"
                            title="Recusar adoção"
                            onClick={() => onReject(item)}
                            type="button"
                          >
                            <X size={17} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length + 1} className="management-empty">
                    Nenhum registro encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <footer className="management-footer">
          <span>
            Exibindo {filteredData.length} de {data.length} registros
          </span>
        </footer>
      </section>
    </section>
  );
}
