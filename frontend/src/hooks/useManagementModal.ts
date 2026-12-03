import { useState } from "react";
import type { ModalMode } from "../components/management-modal";

export interface ModalState<T> {
  mode: ModalMode;
  item?: T;
}

export function useManagementModal<T>() {
  const [modalState, setModalState] = useState<ModalState<T> | null>(null);

  return {
    modalState,
    abrirCriar: () => setModalState({ mode: "create" }),
    abrirVisualizar: (item: T) => setModalState({ mode: "view", item }),
    abrirEditar: (item: T) => setModalState({ mode: "edit", item }),
    abrirExcluir: (item: T) => setModalState({ mode: "delete", item }),
    fecharModal: () => setModalState(null),
  };
}

export function itemToValues<T extends object>(
  item?: T,
): Record<string, string> | undefined {
  if (!item) return undefined;
  return Object.fromEntries(
    Object.entries(item).map(([key, value]) => [key, String(value ?? "")]),
  );
}

