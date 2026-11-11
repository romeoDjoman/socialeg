"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  fallbackWorkspaceContexts,
  isWorkspaceContextId,
  type WorkspaceContextId,
  type WorkspaceContextOption,
} from "./workspace-context";

const storageKey = "socialeg.workspace-context.v1";
const contextChangedEvent = "socialeg:workspace-context-changed";

type WorkspaceContextValue = {
  activeContext: WorkspaceContextId | null;
  availableContexts: WorkspaceContextOption[];
  setActiveContext: (context: WorkspaceContextId) => void;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

function readStoredContext() {
  const storedContext = window.localStorage.getItem(storageKey);

  return isWorkspaceContextId(storedContext) ? storedContext : null;
}

function subscribeToStoredContext(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === storageKey) {
      callback();
    }
  };

  window.addEventListener("storage", onStorage);
  window.addEventListener(contextChangedEvent, callback);

  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(contextChangedEvent, callback);
  };
}

export function WorkspaceContextProvider({
  children,
  contexts = fallbackWorkspaceContexts,
}: {
  children: ReactNode;
  contexts?: WorkspaceContextOption[];
}) {
  const storedContext = useSyncExternalStore(
    subscribeToStoredContext,
    readStoredContext,
    () => null,
  );

  const activeContext =
    storedContext && contexts.some((context) => context.id === storedContext)
      ? storedContext
      : null;

  const setActiveContext = useCallback((context: WorkspaceContextId) => {
    window.localStorage.setItem(storageKey, context);
    window.dispatchEvent(new Event(contextChangedEvent));
  }, []);

  const value = useMemo(
    () => ({ activeContext, availableContexts: contexts, setActiveContext }),
    [activeContext, contexts, setActiveContext],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspaceContext() {
  const context = useContext(WorkspaceContext);

  if (!context) {
    throw new Error("useWorkspaceContext must be used within WorkspaceContextProvider");
  }

  return context;
}
