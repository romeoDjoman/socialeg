import Link from "next/link";
import { AuthShell } from "@/components/layouts/AuthShell";
import { PasswordResetRequestForm } from "@/components/layouts/PasswordRecoveryForms";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="RÉINITIALISER L’ACCÈS"
      title="Mot de passe oublié"
      description="Saisissez l’adresse e-mail associée à votre compte Socialeg. Si elle est reconnue, Laravel vous enverra un lien sécurisé."
      footer={<Link href="/connexion">Retour à la connexion</Link>}
    >
      <PasswordResetRequestForm />
    </AuthShell>
  );
}
