import { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

import '../styles/components/mensagem-toast.css';

interface MensagemToastProps {
  mensagem: string;
  tipo: 'sucesso' | 'erro';
  onFechar: () => void;
}

function MensagemToast({ mensagem, tipo, onFechar }: MensagemToastProps) {
  useEffect(() => {
    if (!mensagem) return;

    const temporizador = setTimeout(() => {
      onFechar();
    }, 3000);

    return () => clearTimeout(temporizador);
  }, [mensagem, onFechar]);

  if (!mensagem) return null;

  return (
    <div
      className={`mensagem-toast mensagem-toast-${tipo}`}
      role={tipo === 'erro' ? 'alert' : 'status'}
    >
      {tipo === 'sucesso' ? (
        <CheckCircle2 size={18} />
      ) : (
        <AlertCircle size={18} />
      )}

      <span>{mensagem}</span>

      <button type="button" onClick={onFechar} aria-label="Fechar mensagem">
        <X size={16} />
      </button>
    </div>
  );
}

export default MensagemToast;
