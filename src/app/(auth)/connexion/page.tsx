import Link from "next/link";
import { AuthShell } from "@/components/layouts/AuthShell";
import { SignInForm } from "@/components/layouts/SignInForm";

export default function SignInPage() {
  return (
    <AuthShell
      eyebrow="ACCÈS SÉCURISÉ"
      title="Connectez-vous à Socialeg"
      description="Utilisez les mêmes identifiants que Socialeg Mobile. La session Web est reliée à Laravel via un cookie sécurisé."
      footer={
        <>
          Vous n’avez pas encore de compte ?{" "}
          <Link href="/inscription">Créer un compte</Link>.
        </>
      }
    >
      <SignInForm />
    </AuthShell>
  );
}
