import { RegisterForm } from "@/components/auth/register-form";

export const metadata = {
  title: "Register - Peblo AI Notes",
};

export default function RegisterPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <RegisterForm />
    </div>
  );
}
