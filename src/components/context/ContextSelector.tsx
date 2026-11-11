"use client";

import Link from "next/link";
import { useWorkspaceContext } from "./WorkspaceContextProvider";
import { getWorkspaceDashboardHref } from "./workspace-context";
import styles from "./ContextSelector.module.css";

export function ContextSelector() {
  const { activeContext, availableContexts, setActiveContext } = useWorkspaceContext();
  const selected = availableContexts.find((context) => context.id === activeContext);

  return (
    <section className={styles.section} aria-labelledby="context-selector-title">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>CONTEXTE ACTIF</p>
        <h1 id="context-selector-title">Choisissez votre espace de travail</h1>
        <p>
          Un même compte peut disposer de plusieurs contextes. Ce choix prépare
          une navigation adaptée sans mélanger les données personnelles et
          organisationnelles.
        </p>
      </div>

      <div className={styles.options}>
        {availableContexts.map((context) => {
          const isSelected = context.id === activeContext;

          return (
            <button
              key={context.id}
              className={styles.option}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveContext(context.id)}
            >
              <span className={styles.optionTopline}>
                <span className={styles.radio} aria-hidden="true" />
                {context.caption}
              </span>
              <span className={styles.optionTitle}>{context.label}</span>
              <span className={styles.optionDescription}>{context.description}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.status} role="status" aria-live="polite">
        {selected ? (
          <>
            <strong>{selected.label} sélectionné.</strong> Ce choix est conservé
            dans ce navigateur pour la navigation. Il ne donne aucun droit d’accès :
            Laravel vérifie les autorisations à chaque requête.
          </>
        ) : (
          "Sélectionnez un contexte pour vérifier l’état actif de l’interface."
        )}
      </div>

      {selected ? (
        <Link className={styles.continueLink} href={getWorkspaceDashboardHref(selected)}>
          Ouvrir l’espace {selected.label} →
        </Link>
      ) : null}
    </section>
  );
}
