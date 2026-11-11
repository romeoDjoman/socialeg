"use client";

import { useWorkspaceContext } from "./WorkspaceContextProvider";
import styles from "./ActiveContextIndicator.module.css";

export function ActiveContextIndicator() {
  const { activeContext, availableContexts } = useWorkspaceContext();
  const selectedContext = availableContexts.find(
    (context) => context.id === activeContext,
  );

  const label = selectedContext ? selectedContext.label : "Choisir un contexte";

  return <span className={styles.indicator}>{label}</span>;
}
