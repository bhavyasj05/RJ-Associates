import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, LogIn } from "lucide-react";
import { loginAdmin } from "@/lib/cms-store";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin Login - RJ Associates" }] }),
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@rjassociates.local");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  return (
    <main className="grid min-h-screen place-items-center bg-forest-deep px-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(216,195,165,0.18),transparent_34%)]" />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!loginAdmin(email, password)) {
            setError("Invalid admin credentials.");
            return;
          }
          navigate({ to: "/admin" });
        }}
        className="relative w-full max-w-md rounded-[2rem] border border-white/10 bg-white p-8 shadow-luxe"
      >
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="mt-6 font-serif text-4xl text-foreground">Admin Login</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign in to manage RJ Associates website content.
        </p>
        <label className="mt-8 block text-sm font-medium text-foreground">Email</label>
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
        />
        <label className="mt-4 block text-sm font-medium text-foreground">Password</label>
        <input
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          type="password"
          className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
        />
        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-forest-deep">
          Login <LogIn className="h-4 w-4" />
        </button>
        <p className="mt-5 text-xs text-muted-foreground">
          Demo credentials are prefilled. Change them from Admin Settings.
        </p>
      </form>
    </main>
  );
}
