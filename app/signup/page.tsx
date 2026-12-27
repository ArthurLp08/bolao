import AuthShell from "@/components/AuthShell";
import RedirectIfAuthenticated from "@/components/RedirectIfAuthenticated";
import SignUpForm from "@/components/SignUpForm";

export default function SignUp() {
  return (
    <RedirectIfAuthenticated>
      <AuthShell>
        <SignUpForm />
      </AuthShell>
    </RedirectIfAuthenticated>
  );
}
