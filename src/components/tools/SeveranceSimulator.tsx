"use client";

import { useState, useId } from "react";
import Link from "next/link";
import styles from "./SeveranceSimulator.module.css";

type RuptureType = "licenciement" | "faute_lourde" | "demission" | "rupture_conventionnelle";
type SocioCategory = "ouvrier" | "employe" | "agent_maitrise" | "cadre";
type InputMode = "direct" | "dates";

export function SeveranceSimulator() {
  const formId = useId();

  // Mode de saisie
  const [inputMode, setInputMode] = useState<InputMode>("direct");

  // Inputs généraux
  const [ruptureType, setRuptureType] = useState<RuptureType>("licenciement");
  const [category, setCategory] = useState<SocioCategory>("agent_maitrise");
  const [monthlySalary, setMonthlySalary] = useState<number>(475000);

  // Saisie directe (Ancienneté & Congés)
  const [seniorityYears, setSeniorityYears] = useState<number>(14);
  const [seniorityMonths, setSeniorityMonths] = useState<number>(0);
  const [monthsSinceLastLeave, setMonthsSinceLastLeave] = useState<number>(7);
  const [daysAlreadyTaken, setDaysAlreadyTaken] = useState<number>(0);

  // Saisie par dates de calendrier
  const [hireDate, setHireDate] = useState<string>("1993-10-01");
  const [terminationDate, setTerminationDate] = useState<string>("2007-09-30");
  const [lastLeaveReturnDate, setLastLeaveReturnDate] = useState<string>("2007-03-01");

  // Préavis
  const [noticeExecuted, setNoticeExecuted] = useState<boolean>(false);
  const [noticeMonths, setNoticeMonths] = useState<number>(3);

  // Présence & Gratification
  const [daysWorkedLastMonth, setDaysWorkedLastMonth] = useState<number>(30);
  const [hasGratification, setHasGratification] = useState<boolean>(false);
  const [gratificationMonthsInYear, setGratificationMonthsInYear] = useState<number>(9);
  const [gratificationRatePercent, setGratificationRatePercent] = useState<number>(75);

  // Dommages et intérêts en cas de licenciement abusif (art. L.18 du Code du travail, max 20 mois)
  const [isAbusive, setIsAbusive] = useState<boolean>(false);
  const [abusiveMonths, setAbusiveMonths] = useState<number>(6);

  // Calcul Ancienneté & Période de congés selon le mode
  let effectiveYears = seniorityYears + seniorityMonths / 12;
  let effectiveMonthsWithoutLeave = monthsSinceLastLeave;

  if (inputMode === "dates" && hireDate && terminationDate) {
    const start = new Date(hireDate);
    const end = new Date(terminationDate);
    if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end > start) {
      const diffMs = end.getTime() - start.getTime();
      const diffDays = diffMs / (1000 * 60 * 60 * 24);
      effectiveYears = diffDays / 365.25;
    }

    if (lastLeaveReturnDate) {
      const leaveReturn = new Date(lastLeaveReturnDate);
      if (!isNaN(leaveReturn.getTime()) && end >= leaveReturn) {
        const leaveDays = (end.getTime() - leaveReturn.getTime()) / (1000 * 60 * 60 * 24);
        effectiveMonthsWithoutLeave = Math.round((leaveDays / 30.4375) * 10) / 10;
      }
    }
  }

  // Barème légal préavis (Convention collective interprofessionnelle ivoirienne)
  function handleCategoryChange(newCat: SocioCategory) {
    setCategory(newCat);
    if (newCat === "cadre") {
      setNoticeMonths(3);
    } else if (newCat === "agent_maitrise") {
      setNoticeMonths(effectiveYears >= 6 ? 3 : 2);
    } else {
      // ouvrier / employe
      if (effectiveYears > 11) setNoticeMonths(3);
      else if (effectiveYears >= 6) setNoticeMonths(2);
      else setNoticeMonths(1);
    }
  }

  // Charger le cas pratique officiel du support (Agent de maîtrise comptable 14 ans, 475 000 FCFA)
  function loadOfficialPracticalCase() {
    setInputMode("direct");
    setRuptureType("licenciement");
    setCategory("agent_maitrise");
    setMonthlySalary(475000);
    setSeniorityYears(14);
    setSeniorityMonths(0);
    setHireDate("1993-10-01");
    setTerminationDate("2007-09-30");
    setLastLeaveReturnDate("2007-03-01");
    setMonthsSinceLastLeave(7);
    setDaysAlreadyTaken(0);
    setNoticeExecuted(false);
    setNoticeMonths(3);
    setDaysWorkedLastMonth(30);
    setHasGratification(false);
    setIsAbusive(false);
  }

  // --- CALCULS LÉGAUX STRICTEMENT CONFORMES AU DROIT IVOIRIEN ---
  const smm = Math.max(0, monthlySalary);
  const dailyWage = Math.round((smm / 30) * 100) / 100; // 15 833,33 FCFA

  // 1. Indemnité de licenciement par tranches (Loi 2015-532 & Décrets 96-200 / 96-201)
  let tranche1Years = 0;
  let tranche2Years = 0;
  let tranche3Years = 0;

  if (effectiveYears > 0) {
    tranche1Years = Math.min(effectiveYears, 5);
    if (effectiveYears > 5) {
      tranche2Years = Math.min(effectiveYears - 5, 5);
    }
    if (effectiveYears > 10) {
      tranche3Years = effectiveYears - 10;
    }
  }

  // Taux légaux : 30% (1-5 ans), 35% (6-10 ans), 40% (> 10 ans)
  const tranche1Amount = Math.round(tranche1Years * (smm * 0.30));
  const tranche2Amount = Math.round(tranche2Years * (smm * 0.35));
  const tranche3Amount = Math.round(tranche3Years * (smm * 0.40));
  const rawSeverance = tranche1Amount + tranche2Amount + tranche3Amount;

  // En cas de faute lourde ou démission : pas d'indemnité légale de licenciement
  const severanceAmount = (ruptureType === "faute_lourde" || ruptureType === "demission")
    ? 0
    : rawSeverance;

  // 2. Indemnité compensatrice de préavis
  const noticeAmount = (noticeExecuted || ruptureType === "faute_lourde" || ruptureType === "demission")
    ? 0
    : Math.round(smm * noticeMonths);

  // 3. Congés payés (2,2 jours ouvrables par mois effectif en Côte d'Ivoire)
  // Dans le cas pratique : 7 mois * 2.2 = 15.4 => 16 jours retenus
  const rawLeaveDaysEarned = effectiveMonthsWithoutLeave * 2.2;
  const leaveDaysDue = Math.max(0, Math.round(rawLeaveDaysEarned) - daysAlreadyTaken);
  const leaveCompensationAmount = Math.round(dailyWage * leaveDaysDue);

  // 4. Salaire de présence effective du dernier mois
  const presenceAmount = Math.round((smm / 30) * Math.min(30, Math.max(0, daysWorkedLastMonth)));

  // 5. Gratification proratisée
  const gratificationAnnual = smm * (gratificationRatePercent / 100);
  const gratificationAmount = hasGratification
    ? Math.round(gratificationAnnual * (Math.min(12, Math.max(0, gratificationMonthsInYear)) / 12))
    : 0;

  // 6. Dommages et intérêts (licenciement abusif, max 20 mois)
  const abusiveDamages = isAbusive && ruptureType === "licenciement"
    ? Math.round(smm * Math.min(20, Math.max(1, abusiveMonths)))
    : 0;

  // TOTAL GÉNÉRAL
  const grandTotal = severanceAmount + noticeAmount + leaveCompensationAmount + presenceAmount + gratificationAmount + abusiveDamages;

  function formatFCFA(val: number) {
    return new Intl.NumberFormat("fr-FR").format(Math.round(val)) + " FCFA";
  }

  return (
    <div className={styles.simulator} id="simulateur">
      {/* BANDEAU EN-TÊTE OFFICIEL */}
      <header className={styles.simHeader}>
        <div className={styles.simEyebrow}>
          ⚖️ CÔTE D’IVOIRE • LOI N° 2015-532 • DÉCRETS 96-200 & 96-201 • CCI DU 19 JUILLET 1977
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <h2 className={styles.simTitle}>Simulateur Officiel des Droits de Rupture & Licenciement</h2>
            <p className={styles.simDesc}>
              Outil de calcul indicatif des indemnités de rupture de contrat de travail (CDI/CDD),
              conforme aux règles du droit social et à la Convention Collective Interprofessionnelle ivoirienne.
            </p>
          </div>
          <button
            type="button"
            onClick={loadOfficialPracticalCase}
            className={styles.presetButton}
            title="Charger le cas comptable 14 ans, 475 000 FCFA"
          >
            ⚡ Charger le cas pratique officiel (14 ans - 475 000 F)
          </button>
        </div>

        <div className={styles.legalRef}>
          <strong>Barème légal ivoirien d’indemnité de licenciement :</strong> 30% du SMM par an (1ère à 5ème année) • 35% par an (6ème à 10ème année) • 40% par an (au-delà de la 10ème année).
        </div>
      </header>

      {/* SÉLECTEUR DE MODE DE SAISIE */}
      <div className={styles.modeTabs}>
        <button
          type="button"
          className={`${styles.modeTab} ${inputMode === "direct" ? styles.modeTabActive : ""}`}
          onClick={() => setInputMode("direct")}
        >
          Saisie directe (Ancienneté en années)
        </button>
        <button
          type="button"
          className={`${styles.modeTab} ${inputMode === "dates" ? styles.modeTabActive : ""}`}
          onClick={() => setInputMode("dates")}
        >
          Saisie par dates précises (Embauche, Rupture, Congés)
        </button>
      </div>

      <div className={styles.grid}>
        {/* COLONNE FORMULAIRE */}
        <div className={styles.formCol}>
          {/* TYPE DE RUPTURE */}
          <div className={styles.fieldGroup}>
            <label htmlFor={`${formId}-rupture`} className={styles.fieldLabel}>Type de rupture de contrat</label>
            <select
              id={`${formId}-rupture`}
              className={styles.select}
              value={ruptureType}
              onChange={(e) => setRuptureType(e.target.value as RuptureType)}
            >
              <option value="licenciement">Licenciement (motif personnel, économique ou faute sérieuse)</option>
              <option value="rupture_conventionnelle">Rupture conventionnelle (indemnité au moins égale au licenciement)</option>
              <option value="faute_lourde">Licenciement pour faute lourde (privatif de préavis et indemnités)</option>
              <option value="demission">Démission du salarié</option>
            </select>
          </div>

          {/* CATÉGORIE SOCIO-PROFESSIONNELLE */}
          <div className={styles.twoCols}>
            <div className={styles.fieldGroup}>
              <label htmlFor={`${formId}-category`} className={styles.fieldLabel}>Catégorie socio-professionnelle</label>
              <select
                id={`${formId}-category`}
                className={styles.select}
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value as SocioCategory)}
              >
                <option value="ouvrier">Ouvrier (cat. 1 à 5)</option>
                <option value="employe">Employé (cat. 1 à 5)</option>
                <option value="agent_maitrise">Agent de maîtrise / Tech. (cat. 6 à 10)</option>
                <option value="cadre">Cadre & Ingénieur (cat. 11+)</option>
              </select>
            </div>
            <div className={styles.fieldGroup}>
              <label htmlFor={`${formId}-salary`} className={styles.fieldLabel}>
                <span>Salaire Moyen Mensuel (SMM)</span>
                <span className={styles.fieldHelper}>Brut 12 derniers mois</span>
              </label>
              <input
                id={`${formId}-salary`}
                type="number"
                className={styles.input}
                value={monthlySalary || ""}
                onChange={(e) => setMonthlySalary(Number(e.target.value))}
                placeholder="Ex: 475000"
                min="0"
                step="1000"
              />
            </div>
          </div>

          {/* SAISIE ANCIENNETÉ */}
          {inputMode === "direct" ? (
            <div className={styles.twoCols}>
              <div className={styles.fieldGroup}>
                <label htmlFor={`${formId}-years`} className={styles.fieldLabel}>Ancienneté (Années)</label>
                <input
                  id={`${formId}-years`}
                  type="number"
                  className={styles.input}
                  value={seniorityYears}
                  onChange={(e) => setSeniorityYears(Math.max(0, Number(e.target.value)))}
                  min="0"
                  max="50"
                />
              </div>
              <div className={styles.fieldGroup}>
                <label htmlFor={`${formId}-months`} className={styles.fieldLabel}>Mois supplémentaires</label>
                <input
                  id={`${formId}-months`}
                  type="number"
                  className={styles.input}
                  value={seniorityMonths}
                  onChange={(e) => setSeniorityMonths(Math.max(0, Math.min(11, Number(e.target.value))))}
                  min="0"
                  max="11"
                />
              </div>
            </div>
          ) : (
            <div className={styles.twoCols}>
              <div className={styles.fieldGroup}>
                <label htmlFor={`${formId}-hire`} className={styles.fieldLabel}>Date d’embauche</label>
                <input
                  id={`${formId}-hire`}
                  type="date"
                  className={styles.input}
                  value={hireDate}
                  onChange={(e) => setHireDate(e.target.value)}
                />
              </div>
              <div className={styles.fieldGroup}>
                <label htmlFor={`${formId}-term`} className={styles.fieldLabel}>Date de rupture effective</label>
                <input
                  id={`${formId}-term`}
                  type="date"
                  className={styles.input}
                  value={terminationDate}
                  onChange={(e) => setTerminationDate(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* PRÉAVIS */}
          {ruptureType !== "faute_lourde" && ruptureType !== "demission" && (
            <div className={styles.fieldGroup}>
              <label htmlFor={`${formId}-notice-months`} className={styles.fieldLabel}>
                <span>Préavis légal ou conventionnel</span>
                <span className={styles.fieldHelper}>Convention Collective Interprofessionnelle</span>
              </label>
              <div style={{ display: "flex", gap: "1rem", marginBottom: "0.5rem" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.85rem", cursor: "pointer" }}>
                  <input
                    type="radio"
                    checked={!noticeExecuted}
                    onChange={() => setNoticeExecuted(false)}
                  />
                  Non exécuté / Dispensé (Indemnité due)
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.85rem", cursor: "pointer" }}>
                  <input
                    type="radio"
                    checked={noticeExecuted}
                    onChange={() => setNoticeExecuted(true)}
                  />
                  Exécuté et payé (0 FCFA dû)
                </label>
              </div>
              {!noticeExecuted && (
                <select
                  id={`${formId}-notice-months`}
                  className={styles.select}
                  value={noticeMonths}
                  onChange={(e) => setNoticeMonths(Number(e.target.value))}
                >
                  <option value="1">1 mois (Ouvriers / Employés &lt; 6 ans)</option>
                  <option value="2">2 mois (Employés 6-11 ans / Agents maîtrise &lt; 6 ans)</option>
                  <option value="3">3 mois (Agents de maîtrise 6+ ans / Cadres et assimilés)</option>
                </select>
              )}
            </div>
          )}

          {/* CONGÉS PAYÉS */}
          {inputMode === "direct" ? (
            <div className={styles.twoCols}>
              <div className={styles.fieldGroup}>
                <label htmlFor={`${formId}-leave-months`} className={styles.fieldLabel}>
                  <span>Mois depuis dernier congé</span>
                  <span className={styles.fieldHelper}>Travail effectif (2,2 j/mois)</span>
                </label>
                <input
                  id={`${formId}-leave-months`}
                  type="number"
                  className={styles.input}
                  value={monthsSinceLastLeave}
                  onChange={(e) => setMonthsSinceLastLeave(Math.max(0, Number(e.target.value)))}
                  min="0"
                  max="36"
                />
              </div>
              <div className={styles.fieldGroup}>
                <label htmlFor={`${formId}-leave-taken`} className={styles.fieldLabel}>
                  <span>Jours déjà pris</span>
                  <span className={styles.fieldHelper}>Consommés par anticipation</span>
                </label>
                <input
                  id={`${formId}-leave-taken`}
                  type="number"
                  className={styles.input}
                  value={daysAlreadyTaken}
                  onChange={(e) => setDaysAlreadyTaken(Math.max(0, Number(e.target.value)))}
                  min="0"
                />
              </div>
            </div>
          ) : (
            <div className={styles.twoCols}>
              <div className={styles.fieldGroup}>
                <label htmlFor={`${formId}-leave-return`} className={styles.fieldLabel}>
                  <span>Retour du dernier congé</span>
                  <span className={styles.fieldHelper}>Point de départ des congés acquis</span>
                </label>
                <input
                  id={`${formId}-leave-return`}
                  type="date"
                  className={styles.input}
                  value={lastLeaveReturnDate}
                  onChange={(e) => setLastLeaveReturnDate(e.target.value)}
                />
              </div>
              <div className={styles.fieldGroup}>
                <label htmlFor={`${formId}-leave-taken-dates`} className={styles.fieldLabel}>
                  <span>Jours pris par anticipation</span>
                  <span className={styles.fieldHelper}>Déductibles</span>
                </label>
                <input
                  id={`${formId}-leave-taken-dates`}
                  type="number"
                  className={styles.input}
                  value={daysAlreadyTaken}
                  onChange={(e) => setDaysAlreadyTaken(Math.max(0, Number(e.target.value)))}
                  min="0"
                />
              </div>
            </div>
          )}

          {/* SALAIRE PRÉSENCE EFFECTIVE & GRATIFICATION */}
          <div className={styles.twoCols}>
            <div className={styles.fieldGroup}>
              <label htmlFor={`${formId}-presence-days`} className={styles.fieldLabel}>Jours travaillés dernier mois</label>
              <input
                id={`${formId}-presence-days`}
                type="number"
                className={styles.input}
                value={daysWorkedLastMonth}
                onChange={(e) => setDaysWorkedLastMonth(Math.max(0, Math.min(30, Number(e.target.value))))}
                min="0"
                max="30"
              />
            </div>
            <div className={styles.fieldGroup}>
              <label htmlFor={`${formId}-gratif-months`} className={styles.fieldLabel}>Mois dans l’année (Gratification)</label>
              <input
                id={`${formId}-gratif-months`}
                type="number"
                className={styles.input}
                value={gratificationMonthsInYear}
                onChange={(e) => setGratificationMonthsInYear(Math.max(0, Math.min(12, Number(e.target.value))))}
                min="0"
                max="12"
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={hasGratification}
                onChange={(e) => setHasGratification(e.target.checked)}
              />
              Gratification annuelle applicable (fin d’année)
            </label>
            {hasGratification && (
              <label htmlFor={`${formId}-gratif-rate`} style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.85rem" }}>
                <span>Taux conventionnel :</span>
                <input
                  id={`${formId}-gratif-rate`}
                  type="number"
                  style={{ width: "70px", padding: "0.2rem 0.4rem", borderRadius: "4px", border: "1px solid var(--slg-color-border-default)" }}
                  value={gratificationRatePercent}
                  onChange={(e) => setGratificationRatePercent(Math.max(0, Number(e.target.value)))}
                />
                <span>%</span>
              </label>
            )}
          </div>

          {/* OPTION LICENCIEMENT ABUSIF (DOMMAGES ET INTÉRÊTS) */}
          {ruptureType === "licenciement" && (
            <div style={{ background: "#fdf2f8", border: "1px solid #fbcfe8", padding: "1rem", borderRadius: "var(--slg-radius-sm)" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 700, fontSize: "0.875rem", cursor: "pointer", color: "#9d174d" }}>
                <input
                  type="checkbox"
                  checked={isAbusive}
                  onChange={(e) => setIsAbusive(e.target.checked)}
                />
                Simuler l’hypothèse d’un Licenciement Abusif (sans motif légitime)
              </label>
              {isAbusive && (
                <div style={{ marginTop: "0.75rem", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                  <span style={{ fontSize: "0.8rem", color: "#831843" }}>
                    Dommages-intérêts réclamés au tribunal du travail (Art. L.18 : max 20 mois de salaire) :
                  </span>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={abusiveMonths}
                    onChange={(e) => setAbusiveMonths(Number(e.target.value))}
                  />
                  <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#831843" }}>
                    {abusiveMonths} mois de salaire ({formatFCFA(smm * abusiveMonths)})
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* COLONNE RÉSULTATS / DÉCOMPTE OFFICIEL */}
        <div className={styles.resultsCol}>
          <div className={styles.resultsCard}>
            <div className={styles.resultsTitle}>
              <span>Décompte des Droits de Rupture</span>
              <span style={{ fontSize: "0.75rem", padding: "0.2rem 0.5rem", background: "#dcfce7", color: "#166534", borderRadius: "999px" }}>
                Droit Ivoirien 2026
              </span>
            </div>

            <div className={styles.totalBanner}>
              <span className={styles.totalLabel}>Total brut estimé des droits</span>
              <span className={styles.totalAmount}>{formatFCFA(grandTotal)}</span>
            </div>

            <div className={styles.breakdownList}>
              {/* 1. INDEMNITÉ DE LICENCIEMENT */}
              <div className={styles.breakdownItem}>
                <span>1. Indemnité légale de licenciement</span>
                <span>{formatFCFA(severanceAmount)}</span>
              </div>

              {severanceAmount > 0 && (
                <div className={styles.trancheDetails}>
                  <div>
                    • Tranche 1 (1 à 5 ans, 30%) : {tranche1Years.toFixed(1)} an(s) × ({formatFCFA(smm)} × 30%) = <strong>{formatFCFA(tranche1Amount)}</strong>
                  </div>
                  {tranche2Years > 0 && (
                    <div>
                      • Tranche 2 (6 à 10 ans, 35%) : {tranche2Years.toFixed(1)} an(s) × ({formatFCFA(smm)} × 35%) = <strong>{formatFCFA(tranche2Amount)}</strong>
                    </div>
                  )}
                  {tranche3Years > 0 && (
                    <div>
                      • Tranche 3 (&gt; 10 ans, 40%) : {tranche3Years.toFixed(1)} an(s) × ({formatFCFA(smm)} × 40%) = <strong>{formatFCFA(tranche3Amount)}</strong>
                    </div>
                  )}
                </div>
              )}

              {/* 2. PRÉAVIS */}
              <div className={styles.breakdownItem}>
                <span>2. Indemnité de préavis ({noticeExecuted ? "Exécuté" : `${noticeMonths} mois`})</span>
                <span>{formatFCFA(noticeAmount)}</span>
              </div>

              {/* 3. CONGÉS PAYÉS */}
              <div className={styles.breakdownItem}>
                <span>3. Congés payés acquis non pris ({leaveDaysDue} jours)</span>
                <span>{formatFCFA(leaveCompensationAmount)}</span>
              </div>
              <div className={styles.trancheDetails} style={{ fontSize: "0.75rem" }}>
                <div>
                  • Base : {effectiveMonthsWithoutLeave.toFixed(1)} mois × 2,2 j/mois = {rawLeaveDaysEarned.toFixed(1)} j (arrondi à {leaveDaysDue} j)
                </div>
                <div>
                  • Salaire journalier moyen (SMM / 30) : {formatFCFA(dailyWage)} / jour
                </div>
              </div>

              {/* 4. SALAIRE DE PRÉSENCE */}
              <div className={styles.breakdownItem}>
                <span>4. Salaire de présence effective ({daysWorkedLastMonth} jours)</span>
                <span>{formatFCFA(presenceAmount)}</span>
              </div>

              {/* 5. GRATIFICATION */}
              {hasGratification && (
                <div className={styles.breakdownItem}>
                  <span>5. Gratification proratisée ({gratificationMonthsInYear}/12 mois)</span>
                  <span>{formatFCFA(gratificationAmount)}</span>
                </div>
              )}

              {/* 6. DOMMAGES ET INTÉRÊTS ABUSIF */}
              {isAbusive && (
                <div className={styles.breakdownItem} style={{ color: "#be123c" }}>
                  <span>6. Dommages et intérêts ({abusiveMonths} mois)</span>
                  <span style={{ color: "#be123c" }}>{formatFCFA(abusiveDamages)}</span>
                </div>
              )}
            </div>

            <div className={styles.noticeWarning}>
              Ce résultat est délivré à titre indicatif selon le barème officiel de la loi n° 2015-532 et de la Convention Collective Interprofessionnelle.
              Une convention collective de branche ou un accord d’entreprise peut prévoir des dispositions plus favorables.
            </div>

            <div className={styles.buttonRow}>
              <Link
                href={`/demande?service=TRAV-05`}
                className={styles.actionBtn}
              >
                Faire certifier ce décompte par un expert Socialeg →
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className={styles.printBtn}
              >
                📄 Imprimer / Exporter le relevé de calcul (PDF)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
