"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { mobileRegistrationProfileOptions } from "@/domain/user-profiles";
import styles from "./AuthForm.module.css";

type ApiError = { error?: { message?: string } };

export function SignUpForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");
    const passwordConfirmation = String(formData.get("passwordConfirmation") ?? "");

    if (password !== passwordConfirmation) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    setIsSubmitting(true);
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        password,
        profileType: formData.get("profileType"),
      }),
    });

    if (!response.ok) {
      const payload = (await response.json()) as ApiError;
      setError(payload.error?.message ?? "Inscription impossible.");
      setIsSubmitting(false);
      return;
    }

    router.replace("/espace");
    router.refresh();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.twoColumns}>
        <div className={styles.field}>
          <label htmlFor="firstName">Prénom</label>
          <input id="firstName" name="firstName" autoComplete="given-name" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="lastName">Nom</label>
          <input id="lastName" name="lastName" autoComplete="family-name" required />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="signup-email">Adresse e-mail</label>
        <input id="signup-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="phone">Téléphone</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="profileType">Profil utilisateur</label>
        <select id="profileType" name="profileType" defaultValue="Particular">
          {mobileRegistrationProfileOptions.map((profile) => (
            <option key={profile.value} value={profile.value}>{profile.label}</option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="signup-password">Mot de passe</label>
        <input
          id="signup-password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={6}
          required
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="passwordConfirmation">Confirmer le mot de passe</label>
        <input
          id="passwordConfirmation"
          name="passwordConfirmation"
          type="password"
          autoComplete="new-password"
          minLength={6}
          required
        />
      </div>
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      <button className={styles.action} type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Création en cours…" : "Créer mon compte"}
      </button>
    </form>
  );
}
