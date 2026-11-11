"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getNormalizedProfileType,
  getProfileTypeLabel,
  mobileRegistrationProfileOptions,
} from "@/domain/user-profiles";
import type { LaravelUser } from "@/server/laravel/types";
import styles from "./AccountPanel.module.css";

type AccountPanelProps = {
  user: LaravelUser | null;
  state: "ready" | "configuration_required" | "unavailable";
};

async function readErrorMessage(response: Response, fallback: string) {
  const payload = (await response.json().catch(() => null)) as {
    error?: { message?: string };
  } | null;

  return payload?.error?.message ?? fallback;
}

export function AccountPanel({ user, state }: AccountPanelProps) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [profileMessage, setProfileMessage] = useState<string | null>(null);
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);
  const [avatarMessage, setAvatarMessage] = useState<string | null>(null);

  async function signOut() {
    setIsSigningOut(true);
    setProfileMessage(null);

    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });

      if (!response.ok) {
        setProfileMessage("Impossible de fermer la session pour le moment.");
        setIsSigningOut(false);
        return;
      }

      router.replace("/");
      router.refresh();
    } catch {
      setProfileMessage("Le service est momentanément indisponible.");
      setIsSigningOut(false);
    }
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSavingProfile(true);
    setProfileMessage(null);
    const form = new FormData(event.currentTarget);
    const profile = {
      firstName: String(form.get("firstName") ?? ""),
      lastName: String(form.get("lastName") ?? ""),
      phone: String(form.get("phone") ?? ""),
      profileType: String(form.get("profileType") ?? ""),
    };

    try {
      const response = await fetch("/api/account/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        setProfileMessage(await readErrorMessage(response, "Le profil n’a pas pu être enregistré."));
        return;
      }

      setProfileMessage("Profil enregistré.");
      router.refresh();
    } catch {
      setProfileMessage("Le service est momentanément indisponible.");
    } finally {
      setIsSavingProfile(false);
    }
  }

  async function uploadAvatar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAvatarMessage(null);
    const formData = new FormData(event.currentTarget);
    const avatar = formData.get("avatar");

    if (!(avatar instanceof File) || !avatar.name) {
      setAvatarMessage("Choisissez une image avant de l’enregistrer.");
      return;
    }

    if (!avatar.type.startsWith("image/") || avatar.size > 2 * 1024 * 1024) {
      setAvatarMessage("Choisissez une image de 2 Mo maximum.");
      return;
    }

    setIsUploadingAvatar(true);

    try {
      const response = await fetch("/api/account/avatar", { method: "POST", body: formData });

      if (!response.ok) {
        setAvatarMessage(await readErrorMessage(response, "La photo n’a pas pu être enregistrée."));
        return;
      }

      event.currentTarget.reset();
      setAvatarMessage("Photo de profil enregistrée.");
      router.refresh();
    } catch {
      setAvatarMessage("Le service est momentanément indisponible.");
    } finally {
      setIsUploadingAvatar(false);
    }
  }

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const currentPassword = String(form.get("currentPassword") ?? "");
    const password = String(form.get("password") ?? "");
    const passwordConfirmation = String(form.get("passwordConfirmation") ?? "");
    setPasswordMessage(null);

    if (!currentPassword || password.length < 6 || password !== passwordConfirmation) {
      setPasswordMessage("Saisissez le mot de passe actuel, un nouveau mot de passe de 6 caractères minimum et sa confirmation.");
      return;
    }

    setIsChangingPassword(true);

    try {
      const response = await fetch("/api/account/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, password, passwordConfirmation }),
      });

      if (!response.ok) {
        setPasswordMessage(await readErrorMessage(response, "Le mot de passe n’a pas pu être modifié."));
        return;
      }

      event.currentTarget.reset();
      setPasswordMessage("Mot de passe modifié.");
    } catch {
      setPasswordMessage("Le service est momentanément indisponible.");
    } finally {
      setIsChangingPassword(false);
    }
  }

  if (state !== "ready" || !user) {
    return (
      <section className={styles.page} aria-labelledby="account-title">
        <header className={styles.header}>
          <p className={styles.eyebrow}>COMPTE</p>
          <h1 id="account-title">Votre compte</h1>
          <p>Votre profil est partagé avec l’application Socialeg Mobile.</p>
        </header>
        <div className={styles.notice} role="status">
          {state === "configuration_required"
            ? "La connexion à Laravel est requise pour consulter le compte."
            : "Le compte est momentanément indisponible."}
        </div>
      </section>
    );
  }

  const normalizedProfileType = getNormalizedProfileType(user.profileType);

  return (
    <section className={styles.page} aria-labelledby="account-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>COMPTE</p>
        <h1 id="account-title">Votre compte Socialeg</h1>
        <p>Gérez vos informations, retrouvez vos démarches et personnalisez vos accès.</p>
      </header>

      <nav className="socialeg-account__shortcuts" aria-label="Raccourcis de compte" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginBottom: "0.5rem" }}>
        <Link href="/dossiers" style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "16px", background: "#ffffff", border: "1px solid #ededed", borderRadius: "12px", textDecoration: "none" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#2563eb", textTransform: "uppercase" }}>Mes dossiers</span>
          <strong style={{ fontSize: "14px", color: "#141414" }}>Suivre mes démarches en cours</strong>
        </Link>
        <Link href="/documents" style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "16px", background: "#ffffff", border: "1px solid #ededed", borderRadius: "12px", textDecoration: "none" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#2563eb", textTransform: "uppercase" }}>Documents</span>
          <strong style={{ fontSize: "14px", color: "#141414" }}>Consulter et partager mes pièces</strong>
        </Link>
        <Link href="/favoris" style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "16px", background: "#ffffff", border: "1px solid #ededed", borderRadius: "12px", textDecoration: "none" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#2563eb", textTransform: "uppercase" }}>Favoris</span>
          <strong style={{ fontSize: "14px", color: "#141414" }}>Retrouver mes textes sauvegardés</strong>
        </Link>
        <Link href="/notifications" style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "16px", background: "#ffffff", border: "1px solid #ededed", borderRadius: "12px", textDecoration: "none" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#2563eb", textTransform: "uppercase" }}>Notifications</span>
          <strong style={{ fontSize: "14px", color: "#141414" }}>Consulter les alertes reçues</strong>
        </Link>
      </nav>

      <form className={styles.card} onSubmit={saveProfile}>
        <div className={styles.sectionHeading}>
          <h2>Informations de profil</h2>
          <p>L’adresse e-mail reste inchangée ici. Le profil est partagé avec l’application Mobile.</p>
        </div>
        <div className={styles.formGrid}>
          <label>
            <span>Prénom</span>
            <input
              autoComplete="given-name"
              defaultValue={user.firstName ?? ""}
              name="firstName"
              required
            />
          </label>
          <label>
            <span>Nom</span>
            <input
              autoComplete="family-name"
              defaultValue={user.lastName ?? ""}
              name="lastName"
              required
            />
          </label>
          <label>
            <span>Adresse e-mail</span>
            <input autoComplete="email" disabled value={user.email} />
          </label>
          <label>
            <span>Téléphone</span>
            <input
              autoComplete="tel"
              defaultValue={user.phone ?? ""}
              name="phone"
            />
          </label>
          <label>
            <span>Profil utilisateur</span>
            <select defaultValue={normalizedProfileType ?? ""} name="profileType">
              {!normalizedProfileType && user.profileType ? (
                <option disabled value="">Profil existant : {getProfileTypeLabel(user.profileType)}</option>
              ) : null}
              {!normalizedProfileType && !user.profileType ? <option disabled value="">Sélectionnez un profil</option> : null}
              {mobileRegistrationProfileOptions.map((profile) => (
                <option key={profile.value} value={profile.value}>{profile.label}</option>
              ))}
            </select>
          </label>
        </div>
        <div className={styles.formActions}>
          <button disabled={isSavingProfile} type="submit">
            {isSavingProfile ? "Enregistrement…" : "Enregistrer le profil"}
          </button>
          {profileMessage ? <p role="status">{profileMessage}</p> : null}
        </div>
      </form>

      <form className={styles.card} onSubmit={uploadAvatar}>
        <div className={styles.sectionHeading}>
          <h2>Photo de profil</h2>
          <p>Ajoutez une image personnelle ; elle est enregistrée par Laravel avec le même compte que Mobile.</p>
        </div>
        <div className={styles.avatarRow}>
          <span className={styles.avatarInitial} aria-hidden="true">
            {(user.firstName?.[0] ?? user.email[0] ?? "S").toUpperCase()}
          </span>
          <label className={styles.fileField}>
            <span>Image (2 Mo maximum)</span>
            <input accept="image/*" name="avatar" type="file" />
          </label>
        </div>
        <div className={styles.formActions}>
          <button disabled={isUploadingAvatar} type="submit">
            {isUploadingAvatar ? "Envoi…" : "Enregistrer la photo"}
          </button>
          {avatarMessage ? <p role="status">{avatarMessage}</p> : null}
        </div>
      </form>

      <form className={styles.card} onSubmit={changePassword}>
        <div className={styles.sectionHeading}>
          <h2>Sécurité</h2>
          <p>Le mot de passe est modifié dans Laravel ; aucune donnée sensible n’est enregistrée par le Web.</p>
        </div>
        <div className={styles.formGrid}>
          <label>
            <span>Mot de passe actuel</span>
            <input autoComplete="current-password" name="currentPassword" required type="password" />
          </label>
          <label>
            <span>Nouveau mot de passe</span>
            <input autoComplete="new-password" minLength={6} name="password" required type="password" />
          </label>
          <label>
            <span>Confirmer le nouveau mot de passe</span>
            <input autoComplete="new-password" minLength={6} name="passwordConfirmation" required type="password" />
          </label>
        </div>
        <div className={styles.formActions}>
          <button disabled={isChangingPassword} type="submit">
            {isChangingPassword ? "Modification…" : "Modifier le mot de passe"}
          </button>
          {passwordMessage ? <p role="status">{passwordMessage}</p> : null}
        </div>
      </form>

      <div className={styles.card}>
        <div className={styles.sectionHeading}>
          <h2>Session</h2>
          <p>Fermez votre session Web sur cet appareil.</p>
        </div>
        <div className={styles.formActions}>
          <button className={styles.signOutButton} disabled={isSigningOut} onClick={signOut} type="button">
            {isSigningOut ? "Déconnexion…" : "Se déconnecter"}
          </button>
        </div>
      </div>
    </section>
  );
}
