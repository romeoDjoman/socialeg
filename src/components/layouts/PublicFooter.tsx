import Link from "next/link";
import styles from "./PublicFooter.module.css";

export function PublicFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandCol}>
          <div className={styles.brandName}>Socialeg</div>
          <p className={styles.brandDesc}>
            La plateforme juridique et numérique consacrée exclusivement au droit social ivoirien : droit du travail et droit de la prévoyance sociale (CNPS).
          </p>
        </div>

        <div>
          <h3 className={styles.colTitle}>Parcours métier</h3>
          <ul className={styles.linkList}>
            <li>
              <Link href="/employeurs">Espace Employeurs & RH</Link>
            </li>
            <li>
              <Link href="/salaries">Espace Salariés & Assurés</Link>
            </li>
            <li>
              <Link href="/services">Prestations juridiques</Link>
            </li>
            <li>
              <Link href="/outils">Outils & Prévoyance CNPS</Link>
            </li>
            <li>
              <Link href="/tarifs">Offres & Formules</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={styles.colTitle}>Documentation</h3>
          <ul className={styles.linkList}>
            <li>
              <Link href="/textes">Codes & Textes officiels</Link>
            </li>
            <li>
              <Link href="/actualites">Actualités sociales</Link>
            </li>
            <li>
              <Link href="/analyses">Analyses d’experts</Link>
            </li>
            <li>
              <Link href="/ressources">Ressources & Guides</Link>
            </li>
            <li>
              <Link href="/lexique">Lexique du droit social</Link>
            </li>
            <li>
              <Link href="/experts">Annuaire des experts</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={styles.colTitle}>Aide & Légal</h3>
          <ul className={styles.linkList}>
            <li>
              <Link href="/faq">Foire aux questions</Link>
            </li>
            <li>
              <Link href="/contact">Nous contacter</Link>
            </li>
            <li>
              <Link href="/legal/cgu">Conditions d’utilisation</Link>
            </li>
            <li>
              <Link href="/legal/confidentialite">Confidentialité & Données</Link>
            </li>
            <li>
              <Link href="/legal/mentions-legales">Mentions légales</Link>
            </li>
            <li>
              <Link href="/legal/cookies">Gestion des cookies</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div>
          © 2026 Socialeg. Droit social ivoirien. Tous droits réservés.
        </div>
        <div className={styles.legalNotice}>
          Plateforme d&apos;information et d&apos;outils d&apos;aide à la décision conforme au droit social ivoirien en vigueur (Loi n° 2015-532, CCN 1977). Ne remplace pas une consultation individualisée auprès d&apos;un professionnel du droit habilité.
        </div>
      </div>
    </footer>
  );
}
