import { changePassword } from "@/lib/auth-actions";

export const dynamic = "force-dynamic";

const inputCls =
  "mt-1.5 w-full rounded-xl border border-input px-3 py-2.5 text-sm outline-none focus:border-ring";

const errorMessages: Record<string, string> = {
  short: "New password must be at least 8 characters.",
  mismatch: "New password and confirmation don't match.",
  wrong: "Current password is incorrect.",
};

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; changed?: string }>;
}) {
  const { error, changed } = await searchParams;

  return (
    <div>
      <h1 className="text-2xl font-bold">Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">Change the admin password.</p>

      <form
        action={changePassword}
        className="mt-6 max-w-sm rounded-2xl border border-border bg-card p-6"
      >
        {changed && (
          <p className="mb-4 rounded-xl border border-success/40 bg-success/15 px-4 py-3 text-sm font-medium text-success">
            Password changed successfully.
          </p>
        )}
        {error && (
          <p className="mb-4 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
            {errorMessages[error] ?? "Something went wrong."}
          </p>
        )}

        <label className="block text-sm font-medium">
          Current password
          <input name="current" type="password" required autoComplete="current-password" className={inputCls} />
        </label>
        <label className="mt-4 block text-sm font-medium">
          New password
          <input name="new" type="password" required minLength={8} autoComplete="new-password" className={inputCls} />
        </label>
        <label className="mt-4 block text-sm font-medium">
          Confirm new password
          <input name="confirm" type="password" required minLength={8} autoComplete="new-password" className={inputCls} />
        </label>

        <button
          type="submit"
          className="mt-6 w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Change password
        </button>
      </form>
    </div>
  );
}
