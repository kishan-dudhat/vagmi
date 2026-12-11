"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type PanelName = "menu" | "search";

interface UiContextValue {
  panel: PanelName | null;
  open: (panel: PanelName) => void;
  /** Closes the given panel (or whichever is open). Ignored if a different panel is already showing. */
  close: (panel?: PanelName) => void;
}

const UiContext = createContext<UiContextValue | null>(null);

/** Tracks which overlay (menu or search) is open. Only one can be open at a time. */
export function UiProvider({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<PanelName | null>(null);

  const open = useCallback((next: PanelName) => setPanel(next), []);
  // A dialog's "close" event can arrive after another panel has already opened,
  // so closing is conditional on the panel still being the one that asked.
  const close = useCallback(
    (target?: PanelName) => setPanel((current) => (target === undefined || current === target ? null : current)),
    [],
  );

  const value = useMemo(() => ({ panel, open, close }), [panel, open, close]);
  return <UiContext value={value}>{children}</UiContext>;
}

export function useUi(): UiContextValue {
  const context = useContext(UiContext);
  if (!context) throw new Error("useUi must be used inside <UiProvider>");
  return context;
}
