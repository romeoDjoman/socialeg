"use client";

import { useState } from "react";
import type { LaravelNotification } from "@/server/laravel/types";
import styles from "./WorkspaceNotifications.module.css";

type WorkspaceNotificationsProps = {
  notifications: LaravelNotification[];
  state: "ready" | "configuration_required" | "unavailable";
};

export function WorkspaceNotifications({
  notifications: initialNotifications,
  state,
}: WorkspaceNotificationsProps) {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [pendingId, setPendingId] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function markRead(notificationId: number) {
    setPendingId(notificationId);
    setMessage(null);

    try {
      const response = await fetch(`/api/workspace/notifications/${notificationId}/read`, {
        method: "PATCH",
      });
      const payload = (await response.json()) as { error?: { message?: string } };

      if (!response.ok) {
        setMessage(payload.error?.message ?? "Impossible de mettre à jour cette notification.");
        return;
      }

      setNotifications((current) =>
        current.map((notification) =>
          notification.id === notificationId ? { ...notification, is_read: true } : notification,
        ),
      );
    } catch {
      setMessage("Le service est momentanément indisponible.");
    } finally {
      setPendingId(null);
    }
  }

  if (state !== "ready") {
    return (
      <section className={styles.page} aria-labelledby="notifications-title">
        <header className={styles.header}>
          <p className={styles.eyebrow}>NOTIFICATIONS</p>
          <h1 id="notifications-title">Vos notifications</h1>
          <p>Retrouvez les messages associés à votre compte Socialeg.</p>
        </header>
        <div className={styles.notice} role="status">
          {state === "configuration_required"
            ? "La connexion au backend Laravel est requise pour afficher les notifications."
            : "Les notifications sont momentanément indisponibles."}
        </div>
      </section>
    );
  }

  return (
    <section className={styles.page} aria-labelledby="notifications-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>NOTIFICATIONS</p>
        <h1 id="notifications-title">Vos notifications</h1>
        <p>Les messages lus restent disponibles dans votre historique de compte.</p>
      </header>

      {message ? <p className={styles.message} role="status">{message}</p> : null}

      {notifications.length === 0 ? (
        <div className={styles.emptyState}>
          <h2>Aucune notification</h2>
          <p>Les informations qui vous sont adressées apparaîtront ici.</p>
        </div>
      ) : (
        <div className={styles.list}>
          {notifications.map((notification) => (
            <article className={styles.item} data-read={notification.is_read} key={notification.id}>
              <div className={styles.itemContent}>
                <div className={styles.itemMeta}>
                  <span>{notification.type}</span>
                  {!notification.is_read ? <span className={styles.unread}>Non lu</span> : null}
                </div>
                <h2>{notification.title}</h2>
                <p>{notification.message}</p>
                <time dateTime={notification.created_at}>
                  {new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(notification.created_at))}
                </time>
              </div>
              {!notification.is_read ? (
                <button disabled={pendingId === notification.id} onClick={() => markRead(notification.id)} type="button">
                  {pendingId === notification.id ? "Mise à jour…" : "Marquer comme lu"}
                </button>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
