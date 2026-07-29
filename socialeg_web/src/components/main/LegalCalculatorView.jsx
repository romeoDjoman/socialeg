import React from 'react';
import { Calculator, CheckCircle2, AlertCircle, FileText, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function LegalCalculatorView() {
  const {
    activeCalculator,
    calcSalary,
    setCalcSalary,
    calcYears,
    setCalcYears,
    calcMonths,
    setCalcMonths
  } = useApp();

  // Calculation Logic for Severance Pay
  const totalYearsDecimal = calcYears + calcMonths / 12;
  let severancePay = 0;
  let calculationDetails = [];

  if (totalYearsDecimal < 0.66) {
    // Less than 8 months: 0 severance
    severancePay = 0;
    calculationDetails.push({ label: 'Ancienneté insuffisante (< 8 mois)', amount: 0 });
  } else {
    const yearsUnder10 = Math.min(totalYearsDecimal, 10);
    const yearsAbove10 = Math.max(0, totalYearsDecimal - 10);

    const part1 = calcSalary * (1 / 4) * yearsUnder10;
    const part2 = calcSalary * (1 / 3) * yearsAbove10;

    severancePay = Math.round((part1 + part2) * 100) / 100;

    calculationDetails.push({
      label: `Tranche jusqu'à 10 ans (${yearsUnder10.toFixed(2)} ans × 1/4 × ${calcSalary}€)`,
      amount: Math.round(part1 * 100) / 100
    });

    if (yearsAbove10 > 0) {
      calculationDetails.push({
        label: `Tranche au-delà de 10 ans (${yearsAbove10.toFixed(2)} ans × 1/3 × ${calcSalary}€)`,
        amount: Math.round(part2 * 100) / 100
      });
    }
  }

  return (
    <div className="view-scroll-container" style={{ padding: '32px 48px' }}>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Calculator size={28} color="#339CFF" />
          <div>
            <h1 className="page-title" style={{ fontSize: '24px' }}>Simulateur d'Indemnité de Licenciement</h1>
            <p className="page-subtitle">Calculateur légal selon les règles du Code du Travail (Art. L1234-9)</p>
          </div>
        </div>
      </div>

      <div className="appshot-content-grid" style={{ gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
        {/* Form Inputs */}
        <div className="settings-card" style={{ padding: '20px' }}>
          <h3 className="detail-card-title" style={{ marginBottom: '16px' }}>Paramètres du Salarié</h3>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '6px' }}>
              Salaire mensuel brut de référence (€)
            </label>
            <input
              type="number"
              className="text-input-field"
              style={{ width: '100%' }}
              value={calcSalary}
              onChange={(e) => setCalcSalary(Number(e.target.value))}
            />
            <span style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
              Moyenne des 12 ou 3 derniers mois (le plus favorable).
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '6px' }}>
                Ancienneté (Années)
              </label>
              <input
                type="number"
                className="text-input-field"
                style={{ width: '100%' }}
                value={calcYears}
                onChange={(e) => setCalcYears(Number(e.target.value))}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '6px' }}>
                Mois supplémentaires
              </label>
              <input
                type="number"
                className="text-input-field"
                style={{ width: '100%' }}
                min="0"
                max="11"
                value={calcMonths}
                onChange={(e) => setCalcMonths(Number(e.target.value))}
              />
            </div>
          </div>
        </div>

        {/* Live Calculation Output Card */}
        <div className="settings-card" style={{ padding: '20px', backgroundColor: 'var(--bg-card-hover)', borderColor: 'var(--accent-color)' }}>
          <h3 className="detail-card-title" style={{ color: 'var(--accent-color)', marginBottom: '8px' }}>
            Résultat de la Simulation
          </h3>

          <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px' }}>
            {severancePay.toLocaleString('fr-FR')} €
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Détail de la formule
            </span>
            {calculationDetails.map((detail, idx) => (
              <div key={idx} className="detail-row" style={{ padding: '6px 0' }}>
                <span className="detail-label" style={{ fontSize: '12px' }}>{detail.label}</span>
                <span className="detail-value" style={{ fontSize: '12.5px' }}>{detail.amount.toLocaleString('fr-FR')} €</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
