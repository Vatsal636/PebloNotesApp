import { LoginForm } from "@/components/auth/login-form";

export const metadata = {
  title: "Login - Peblo AI Notes",
};

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <LoginForm />
    </div>
  );
}
