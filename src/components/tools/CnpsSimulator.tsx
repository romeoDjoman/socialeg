"use client";

import { useState, useId } from "react";
import Link from "next/link";
import styles from "./CnpsSimulator.module.css";

export function CnpsSimulator() {
  const formId = useId();
  const [grossSalary, setGrossSalary] = useState<number>(475000);
  const [atRiskRate, setAtRiskRate] = useState<number>(3); // 2%, 3%, 4% ou 5%
  const [employeeCount, setEmployeeCount] = useState<number>(1);
  const [hasCmu, setHasCmu] = useState<boolean>(true);

  // Plafonds officiels CNPS Côte d'Ivoire
  const PLAFOND_PF_AT = 70000; // 70 000 FCFA par mois pour Prestations Familiales et Accidents du Travail
  const PLAFOND_RETRAITE = 3750000; // 45 x SMIG ou 3 750 000 FCFA mensuel max pour l'assurance vieillesse
  const CMU_COTISATION_UNITAIRE = 1000; // 1 000 FCFA / mois

  const salary = Math.max(0, grossSalary);

  // 1. Assiettes de cotisation
  const basePfAt = Math.min(salary, PLAFOND_PF_AT);
  const baseRetraite = Math.min(salary, PLAFOND_RETRAITE);

  // 2. Prestations Familiales (5,75% Employeur, 0% Salarié)
  const pfEmployer = Math.round(basePfAt * 0.0575);
  const pfEmployee = 0;

  // 3. Accidents du Travail & Maladies Professionnelles (2% à 5% Employeur, 0% Salarié)
  const atEmployer = Math.round(basePfAt * (atRiskRate / 100));
  const atEmployee = 0;

  // 4. Assurance Vieillesse / Retraite (14% total : 7,7% Employeur, 6,3% Salarié)
  const retraiteEmployer = Math.round(baseRetraite * 0.077);
  const retraiteEmployee = Math.round(baseRetraite * 0.063);

  // 5. CMU (1 000 FCFA / mois)
  const cmuTotal = hasCmu ? CMU_COTISATION_UNITAIRE : 0;

  // Totaux mensuels par salarié
  const totalEmployerPerEmployee = pfEmployer + atEmployer + retraiteEmployer;
  const totalEmployeePerEmployee = pfEmployee + atEmployee + retraiteEmployee + cmuTotal;
  const grandTotalPerEmployee = totalEmployerPerEmployee + totalEmployeePerEmployee;

  // Totaux entreprise (pour l'effectif renseigné)
  const count = Math.max(1, employeeCount);
  const totalEmployerCompany = totalEmployerPerEmployee * count;
  const totalEmployeeCompany = totalEmployeePerEmployee * count;
  const grandTotalCompany = grandTotalPerEmployee * count;

  // Salaire Net avant impôts (estimation brute - cotisations sociales)
  const estimatedNetSalary = salary - totalEmployeePerEmployee;

  function formatFCFA(val: number) {
    return new Intl.NumberFormat("fr-FR").format(Math.round(val)) + " FCFA";
  }

  return (
    <div className={styles.simulator} id="simulateur-cnps">
      <header className={styles.simHeader}>
        <div className={styles.simEyebrow}>
          🛡️ CÔTE D’IVOIRE • CODE DE PRÉVOYANCE SOCIALE • DÉCRET N° 2012-03 DU 11 JANVIER 2012
        </div>
        <h2 className={styles.simTitle}>Simulateur de Cotisations Sociales CNPS & CMU</h2>
        <p className={styles.simDesc}>
          Calculez la répartition précise des cotisations sociales obligatoires entre l’employeur (charges patronales)
          et le salarié (retenue sur salaire) en vigueur en République de Côte d’Ivoire.
        </p>

        <div className={styles.legalRef}>
          <strong>Règles de plafonnement CNPS :</strong> Prestations Familiales &amp; Accidents du travail plafonnés à <strong>70 000 FCFA/mois</strong>. Retraite (14%) plafonnée à <strong>3 750 000 FCFA/mois</strong> (45 fois le SMIG).
        </div>
      </header>

      <div className={styles.grid}>
        {/* FORMULAIRE PARAMÈTRES */}
        <div className={styles.formCol}>
          <div className={styles.fieldGroup}>
            <label htmlFor={`${formId}-salary`} className={styles.fieldLabel}>
              <span>Salaire Brut Mensuel Soumis</span>
              <span className={styles.fieldHelper}>Assiette de base</span>
            </label>
            <input
              id={`${formId}-salary`}
              type="number"
              className={styles.input}
              value={grossSalary || ""}
              onChange={(e) => setGrossSalary(Number(e.target.value))}
              placeholder="Ex: 475000"
              min="0"
              step="5000"
            />
          </div>

          <div className={styles.twoCols}>
            <div className={styles.fieldGroup}>
              <label htmlFor={`${formId}-risk`} className={styles.fieldLabel}>
                <span>Taux de Risque AT/MP</span>
                <span className={styles.fieldHelper}>Activité entreprise</span>
              </label>
              <select
                id={`${formId}-risk`}
                className={styles.select}
                value={atRiskRate}
                onChange={(e) => setAtRiskRate(Number(e.target.value))}
              >
                <option value="2">2 % — Risque faible (Bureaux, Banques, Services)</option>
                <option value="3">3 % — Risque moyen standard (Commerce, Hôtellerie)</option>
                <option value="4">4 % — Risque élevé (Industrie manufacturière, Transport)</option>
                <option value="5">5 % — Risque très élevé (BTP, Mines, Carrières)</option>
              </select>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor={`${formId}-count`} className={styles.fieldLabel}>
                <span>Nombre de salariés</span>
                <span className={styles.fieldHelper}>Effectif pour la masse</span>
              </label>
              <input
                id={`${formId}-count`}
                type="number"
                className={styles.input}
                value={employeeCount}
                onChange={(e) => setEmployeeCount(Math.max(1, Number(e.target.value)))}
                min="1"
                max="1000"
              />
            </div>
          </div>

          <div style={{ marginTop: "0.5rem" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={hasCmu}
                onChange={(e) => setHasCmu(e.target.checked)}
              />
              <span>Inclure la cotisation obligatoire CMU (1 000 FCFA / salarié)</span>
            </label>
          </div>

          <div className={styles.infoCard}>
            <h4 style={{ margin: "0 0 0.5rem 0", fontSize: "0.85rem", color: "#1e3a8a" }}>
              💡 Repères pour le service RH &amp; Comptabilité
            </h4>
            <ul style={{ margin: 0, paddingLeft: "1.2rem", fontSize: "0.8rem", color: "#3b82f6", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
              <li><strong>Prestations Familiales :</strong> 5,75% (charge exclusive employeur).</li>
              <li><strong>Accidents du Travail :</strong> {atRiskRate}% (charge exclusive employeur).</li>
              <li><strong>Retraite :</strong> 7,7% employeur + 6,3% salarié = 14% total.</li>
              <li><strong>Échéance de déclaration CNPS :</strong> Mensuelle (si 20+ salariés) ou trimestrielle (si &lt; 20 salariés), au plus tard le 15 du mois suivant.</li>
            </ul>
          </div>
        </div>

        {/* COLONNE RÉSULTATS */}
        <div className={styles.resultsCol}>
          <div className={styles.resultsCard}>
            <div className={styles.resultsTitle}>
              <span>Décompte Cotisations Mensuelles</span>
              <span style={{ fontSize: "0.75rem", padding: "0.2rem 0.5rem", background: "#dbeafe", color: "#1e40af", borderRadius: "999px" }}>
                Barème CNPS
              </span>
            </div>

            {/* BANDEAUX DE TOTAUX */}
            <div className={styles.totalGrid}>
              <div className={styles.totalBlockEmployer}>
                <span className={styles.blockLabel}>Charges Patronales (Employeur)</span>
                <span className={styles.blockAmount}>{formatFCFA(totalEmployerPerEmployee)}</span>
                <span className={styles.blockSub}>par salarié / mois</span>
              </div>
              <div className={styles.totalBlockEmployee}>
                <span className={styles.blockLabel}>Retenue Salariale</span>
                <span className={styles.blockAmount}>{formatFCFA(totalEmployeePerEmployee)}</span>
                <span className={styles.blockSub}>déduit du salaire brut</span>
              </div>
            </div>

            {/* DÉTAIL DES BRANCHES */}
            <div className={styles.breakdownList}>
              <div className={styles.breakdownItem}>
                <div>
                  <strong>Prestations Familiales (5,75%)</strong>
                  <div style={{ fontSize: "0.75rem", color: "var(--slg-color-text-tertiary)" }}>
                    Assiette plafonnée à {formatFCFA(basePfAt)}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div>Patronal : {formatFCFA(pfEmployer)}</div>
                  <div style={{ fontSize: "0.75rem", color: "#16a34a" }}>Salarié : 0 FCFA</div>
                </div>
              </div>

              <div className={styles.breakdownItem}>
                <div>
                  <strong>Accidents du Travail ({atRiskRate}%)</strong>
                  <div style={{ fontSize: "0.75rem", color: "var(--slg-color-text-tertiary)" }}>
                    Assiette plafonnée à {formatFCFA(basePfAt)}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div>Patronal : {formatFCFA(atEmployer)}</div>
                  <div style={{ fontSize: "0.75rem", color: "#16a34a" }}>Salarié : 0 FCFA</div>
                </div>
              </div>

              <div className={styles.breakdownItem}>
                <div>
                  <strong>Retraite / Vieillesse (14%)</strong>
                  <div style={{ fontSize: "0.75rem", color: "var(--slg-color-text-tertiary)" }}>
                    Assiette : {formatFCFA(baseRetraite)}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div>Patronal (7,7%) : {formatFCFA(retraiteEmployer)}</div>
                  <div style={{ color: "#d97706" }}>Salarié (6,3%) : {formatFCFA(retraiteEmployee)}</div>
                </div>
              </div>

              {hasCmu && (
                <div className={styles.breakdownItem}>
                  <div>
                    <strong>CMU (Couverture Maladie Universelle)</strong>
                    <div style={{ fontSize: "0.75rem", color: "var(--slg-color-text-tertiary)" }}>
                      Cotisation mensuelle obligatoire
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: "#d97706" }}>Salarié : {formatFCFA(cmuTotal)}</div>
                  </div>
                </div>
              )}
            </div>

            {/* ESTIMATION NET SALARIÉ */}
            <div className={styles.netCard}>
              <span>Salaire net estimé avant impôts (ITS/IGR) :</span>
              <strong>{formatFCFA(estimatedNetSalary)}</strong>
            </div>

            {/* RECAPITULATIF ENTREPRISE SI MULTI-SALARIÉS */}
            {count > 1 && (
              <div className={styles.companySummary}>
                <strong>Masse globale pour {count} salariés :</strong>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.25rem" }}>
                  <span>Cotisations patronales totales :</span>
                  <strong>{formatFCFA(totalEmployerCompany)}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Retenues salariales totales :</span>
                  <strong>{formatFCFA(totalEmployeeCompany)}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #cbd5e1", paddingTop: "0.25rem", marginTop: "0.25rem" }}>
                  <span>Total à verser à la CNPS :</span>
                  <strong style={{ color: "#1e40af" }}>{formatFCFA(grandTotalCompany)}</strong>
                </div>
              </div>
            )}

            <div className={styles.buttonRow}>
              <Link
                href={`/demande?service=PREV-01`}
                className={styles.actionBtn}
              >
                Assistance audit CNPS &amp; Déclaration RH →
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className={styles.printBtn}
              >
                📄 Imprimer le décompte des cotisations
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

