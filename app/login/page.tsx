import AuthShell from "@/components/AuthShell";
import LoginForm from "@/components/LoginForm";
import RedirectIfAuthenticated from "@/components/RedirectIfAuthenticated";

export default function Login() {
  return (
    <RedirectIfAuthenticated>
      <AuthShell>
        <LoginForm />
      </AuthShell>
    </RedirectIfAuthenticated>
  );
}
