"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import styles from "./AuthForm.module.css";

type ApiError = { error?: { message?: string } };

async function getErrorMessage(response: Response, fallback: string) {
  const payload = (await response.json().catch(() => null)) as ApiError | null;
  return payload?.error?.message ?? fallback;
}

export function PasswordResetRequestForm() {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.get("email") }),
      });

      if (!response.ok) {
        setError(await getErrorMessage(response, "La demande n’a pas pu être envoyée."));
        return;
      }

      setMessage("Si cette adresse correspond à un compte, un lien de réinitialisation vient d’être envoyé.");
    } catch {
      setError("Le service est momentanément indisponible.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="recovery-email">Adresse e-mail</label>
        <input autoComplete="email" id="recovery-email" name="email" required type="email" />
      </div>
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      {message ? <p className={styles.success} role="status">{message}</p> : null}
      <button className={styles.action} disabled={isSubmitting} type="submit">
        {isSubmitting ? "Envoi en cours…" : "Envoyer le lien"}
      </button>
    </form>
  );
}

export function PasswordResetForm({ email, token }: { email: string; token: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");
    const passwordConfirmation = String(formData.get("passwordConfirmation") ?? "");
    setError(null);

    if (password.length < 8 || password !== passwordConfirmation) {
      setError("Saisissez un mot de passe de 8 caractères minimum et sa confirmation.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token, password, passwordConfirmation }),
      });

      if (!response.ok) {
        setError(await getErrorMessage(response, "Le mot de passe n’a pas pu être réinitialisé."));
        return;
      }

      router.replace("/connexion");
      router.refresh();
    } catch {
      setError("Le service est momentanément indisponible.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!email || !token) {
    return (
      <p className={styles.error} role="alert">
        Ce lien de réinitialisation est incomplet. Demandez un nouveau lien depuis <Link href="/mot-de-passe-oublie">la page dédiée</Link>.
      </p>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="reset-email">Adresse e-mail</label>
        <input autoComplete="email" disabled id="reset-email" value={email} />
      </div>
      <div className={styles.field}>
        <label htmlFor="reset-password">Nouveau mot de passe</label>
        <input autoComplete="new-password" id="reset-password" minLength={8} name="password" required type="password" />
      </div>
      <div className={styles.field}>
        <label htmlFor="reset-password-confirmation">Confirmer le nouveau mot de passe</label>
        <input autoComplete="new-password" id="reset-password-confirmation" minLength={8} name="passwordConfirmation" required type="password" />
      </div>
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      <button className={styles.action} disabled={isSubmitting} type="submit">
        {isSubmitting ? "Réinitialisation…" : "Réinitialiser le mot de passe"}
      </button>
    </form>
  );
}
