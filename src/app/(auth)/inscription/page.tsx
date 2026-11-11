import Link from "next/link";
import { AuthShell } from "@/components/layouts/AuthShell";
import { SignUpForm } from "@/components/layouts/SignUpForm";

export default function SignUpPage() {
  return (
    <AuthShell
      eyebrow="CRÉER UN ACCÈS"
      title="Créez votre compte"
      description="Votre compte Laravel est partagé avec Socialeg Mobile. Le contexte initial pourra être complété par des délégations organisationnelles autorisées."
      footer={
        <>
          Vous avez déjà un compte ?{" "}
          <Link href="/connexion">Voir la connexion</Link>.
        </>
      }
    >
      <SignUpForm />
    </AuthShell>
  );
}
