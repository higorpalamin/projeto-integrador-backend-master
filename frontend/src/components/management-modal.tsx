import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';

export interface ManagementField {
  key: string;
  label: string;
  type?: 'text' | 'email' | 'select';
  options?: string[];
  required?: boolean;
  placeholder?: string;
}

export type ModalMode = 'view' | 'create' | 'edit' | 'delete';

interface ManagementModalProps {
  mode: ModalMode;
  title: string;
  fields: ManagementField[];
  initialValues?: Record<string, string>;
  deleteMessage?: string;
  onClose: () => void;
  onSubmit?: (values: Record<string, string>) => void;
  onConfirmDelete?: () => void;
}

export default function ManagementModal({
  mode,
  title,
  fields,
  initialValues = {},
  deleteMessage,
  onClose,
  onSubmit,
  onConfirmDelete,
}: ManagementModalProps) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const base: Record<string, string> = {};
    for (const field of fields) {
      base[field.key] =
        initialValues[field.key] ??
        (field.type === 'select' && field.options?.length && !field.placeholder
          ? field.options[0]
          : '');
    }
    return base;
  });

  const [erro, setErro] = useState('');

  function handleFormSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro('');

    for (const field of fields) {
      if (field.required && !values[field.key]?.trim()) {
        setErro(`Preencha o campo "${field.label}".`);
        return;
      }
    }

    onSubmit?.(
      Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()])),
    );
  }

  return (
    <div className="management-modal-backdrop" role="dialog" aria-modal="true">
      <div className="management-modal">
        <div className="management-modal-header">
          <h2>{title}</h2>
          <button
            type="button"
            className="management-modal-close"
            onClick={onClose}
            aria-label="Fechar modal"
          >
            <X size={20} />
          </button>
        </div>

        {mode === 'view' && (
          <>
            <div className="management-modal-details">
              {fields.map((field) => (
                <div className="management-modal-detail-item" key={field.key}>
                  <span>{field.label}</span>
                  <strong>{initialValues[field.key] || '—'}</strong>
                </div>
              ))}
            </div>
            <div className="management-modal-footer">
              <button
                type="button"
                className="management-primary-button"
                onClick={onClose}
              >
                Fechar
              </button>
            </div>
          </>
        )}

        {(mode === 'create' || mode === 'edit') && (
          <form onSubmit={handleFormSubmit}>
            <div className="management-modal-fields">
              {fields.map((field) => (
                <div className="management-modal-field" key={field.key}>
                  <label htmlFor={`field-${field.key}`}>{field.label}</label>
                  {field.type === 'select' && field.options ? (
                    <select
                      id={`field-${field.key}`}
                      value={values[field.key] ?? ''}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          [field.key]: e.target.value,
                        }))
                      }
                    >
                      {field.placeholder && (
                        <option value="" disabled>
                          {field.placeholder}
                        </option>
                      )}

                      {field.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={`field-${field.key}`}
                      type={field.type || 'text'}
                      value={values[field.key] ?? ''}
                      placeholder={field.placeholder}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          [field.key]: e.target.value,
                        }))
                      }
                    />
                  )}
                </div>
              ))}
            </div>

            {erro && (
              <p className="management-modal-error" role="alert">
                {erro}
              </p>
            )}

            <div className="management-modal-footer">
              <button
                type="button"
                className="management-secondary-button"
                onClick={onClose}
              >
                Cancelar
              </button>
              <button type="submit" className="management-primary-button">
                Salvar
              </button>
            </div>
          </form>
        )}

        {mode === 'delete' && (
          <>
            <p className="management-modal-confirm-text">
              {deleteMessage || 'Deseja realmente excluir este registro?'}
            </p>
            <div className="management-modal-footer">
              <button
                type="button"
                className="management-secondary-button"
                onClick={onClose}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="management-danger-button"
                onClick={onConfirmDelete}
              >
                Excluir
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
