import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { AdminLoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  if (isAdmin()) redirect("/admin/dashboard");
  return (
    <main className="min-h-screen flex items-center justify-center bg-ink-50/40 px-5">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-ink mb-4">
            <span className="text-brand font-display font-bold text-xl">H</span>
          </div>
          <h1 className="display text-2xl text-ink">Hook Forge Admin</h1>
          <p className="mt-2 text-sm text-ink-500">Internal — Yuvaan Technologies</p>
        </div>
        <AdminLoginForm />
        <p className="mt-6 text-center text-xs text-ink-400">
          Forgot the password? Check the <code className="bg-ink-100 px-1.5 py-0.5 rounded">ADMIN_PASSWORD</code> env var.
        </p>
      </div>
    </main>
  );
}
