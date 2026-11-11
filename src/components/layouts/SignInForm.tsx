"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./AuthForm.module.css";

type ApiError = { error?: { message?: string } };

export function SignInForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });

    if (!response.ok) {
      const payload = (await response.json()) as ApiError;
      setError(payload.error?.message ?? "Connexion impossible.");
      setIsSubmitting(false);
      return;
    }

    router.replace("/espace");
    router.refresh();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="email">Adresse e-mail</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="password">Mot de passe</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </div>
      <Link className={styles.textLink} href="/mot-de-passe-oublie">Mot de passe oublié ?</Link>
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      <button className={styles.action} type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Connexion en cours…" : "Se connecter"}
      </button>
    </form>
  );
}
