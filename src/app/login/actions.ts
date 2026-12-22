"use server";

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { db } from "@/lib/db";

export type FormState = { error?: string } | undefined;

export async function signUp(_prev: FormState, form: FormData): Promise<FormState> {
  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");

  if (!name) return { error: "Add a name." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "That email does not look right." };
  if (password.length < 8) return { error: "Password needs at least 8 characters." };

  const taken = await db.user.findUnique({ where: { email } });
  if (taken) return { error: "That email already has an account." };

  const hash = await bcrypt.hash(password, 10);
  await db.user.create({ data: { name, email, password: hash } });

  await signIn("credentials", { email, password, redirectTo: "/" });
}

export async function logIn(_prev: FormState, form: FormData): Promise<FormState> {
  try {
    await signIn("credentials", {
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      redirectTo: "/",
    });
  } catch (e) {
    if (e instanceof AuthError) return { error: "Wrong email or password." };
    throw e;
  }
}
