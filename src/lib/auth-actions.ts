"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { getAuthSecret, hashPassword, verifyPassword } from "@/lib/auth";
import {
  SESSION_COOKIE,
  SESSION_TTL_MS,
  signSession,
  verifySession,
} from "@/lib/session";

export async function login(form: FormData) {
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const next = String(form.get("next") ?? "/admin");

  const user = await db.query.adminUsers.findFirst({
    where: eq(adminUsers.username, username),
  });

  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    redirect(`/login?error=1&next=${encodeURIComponent(next)}`);
  }

  const token = await signSession(
    { u: user.username, exp: Date.now() + SESSION_TTL_MS },
    getAuthSecret()
  );

  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  });

  redirect(next.startsWith("/") ? next : "/admin");
}

export async function logout() {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
  redirect("/login");
}

async function currentUsername(): Promise<string | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const payload = await verifySession(token, getAuthSecret());
  return payload?.u ?? null;
}

export async function changePassword(form: FormData) {
  const username = await currentUsername();
  if (!username) redirect("/login");

  const current = String(form.get("current") ?? "");
  const next = String(form.get("new") ?? "");
  const confirm = String(form.get("confirm") ?? "");

  if (next.length < 8) redirect("/admin/settings?error=short");
  if (next !== confirm) redirect("/admin/settings?error=mismatch");

  const user = await db.query.adminUsers.findFirst({
    where: eq(adminUsers.username, username),
  });
  if (!user || !(await verifyPassword(current, user.passwordHash))) {
    redirect("/admin/settings?error=wrong");
  }

  await db
    .update(adminUsers)
    .set({ passwordHash: await hashPassword(next), updatedAt: new Date() })
    .where(eq(adminUsers.id, user.id));

  redirect("/admin/settings?changed=1");
}
