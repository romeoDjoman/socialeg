import Link from "next/link";
import { AuthShell } from "@/components/layouts/AuthShell";
import { PasswordResetForm } from "@/components/layouts/PasswordRecoveryForms";

export const instant = false;

type ResetPasswordPageProps = {
  searchParams: Promise<{ email?: string; token?: string }>;
};

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const { email = "", token = "" } = await searchParams;

  return (
    <AuthShell
      eyebrow="NOUVEAU MOT DE PASSE"
      title="Réinitialisez votre accès"
      description="Choisissez un nouveau mot de passe pour votre compte Socialeg partagé avec Mobile."
      footer={<Link href="/connexion">Retour à la connexion</Link>}
    >
      <PasswordResetForm email={email} token={token} />
    </AuthShell>
  );
}
