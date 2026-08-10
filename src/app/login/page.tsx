import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, WashingMachine } from "lucide-react";
import { login } from "@/lib/auth-actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

const inputCls =
  "mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border/60 bg-background/85 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <WashingMachine className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              Bharat<span className="text-primary">Laundry</span>
            </span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to site
          </Link>
        </div>
      </header>

      <main className="relative flex flex-1 items-center overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "var(--gradient-soft)" }}
        />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-2">
          {/* Image panel */}
          <div className="relative hidden lg:block">
            <Image
              src="/images/hero-laundry.jpg"
              alt="Freshly folded laundry and pressed shirts at a BharatLaundry studio"
              width={1408}
              height={1104}
              priority
              className="w-full rounded-3xl object-cover shadow-[var(--shadow-lift)]"
            />
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-[var(--shadow-soft)]">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/25 text-accent-foreground">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Staff-only console</p>
                <p className="text-xs text-muted-foreground">
                  Orders, tags, invoices & riders
                </p>
              </div>
            </div>
          </div>

          {/* Login form */}
          <div className="mx-auto w-full max-w-md">
            <form
              action={login}
              className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-lift)] sm:p-8"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
                <ShieldCheck className="h-3.5 w-3.5" /> Admin area
              </span>
              <h1 className="mt-4 text-3xl">Welcome back</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Sign in to manage orders, print tags and invoices.
              </p>

              {error && (
                <p className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                  Wrong username or password.
                </p>
              )}

              <input type="hidden" name="next" value={next ?? "/admin"} />

              <label className="mt-6 block text-sm font-medium">
                Username
                <input
                  name="username"
                  required
                  autoComplete="username"
                  placeholder="admin"
                  className={inputCls}
                />
              </label>
              <label className="mt-4 block text-sm font-medium">
                Password
                <input
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className={inputCls}
                />
              </label>

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Sign in
              </button>

              <p className="mt-3 text-center text-xs text-muted-foreground">
                Forgot the password? Ask an admin to reset it from Settings.
              </p>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
