"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import { hashPassword, comparePassword } from "@/lib/auth";
import { createSession, clearSession } from "@/lib/session";
import { redirect } from "next/navigation";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["CANDIDATE", "RECRUITER", "ADMIN"]),
});

export async function registerAction(prevState: any, formData: FormData) {
  try {
    const rawData = Object.fromEntries(formData);
    const parsed = registerSchema.safeParse(rawData);

    if (!parsed.success) {
      return { error: (parsed.error as any).errors[0].message };
    }

    const { name, email, password, role } = parsed.data;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return { error: "User with this email already exists" };
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    });

    if (role === "CANDIDATE") {
      await prisma.profile.create({
        data: { userId: user.id },
      });
    }

    await createSession({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    return { success: true, role: user.role };
  } catch (error) {
    return { error: "Something went wrong" };
  }
}

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export async function loginAction(prevState: any, formData: FormData) {
  try {
    const rawData = Object.fromEntries(formData);
    const parsed = loginSchema.safeParse(rawData);

    if (!parsed.success) {
      return { error: (parsed.error as any).errors[0].message };
    }

    const { email, password } = parsed.data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return { error: "Invalid credentials" };
    }

    const isValid = await comparePassword(password, user.password);
    if (!isValid) {
      return { error: "Invalid credentials" };
    }

    await createSession({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    return { success: true, role: user.role };
  } catch (error) {
    return { error: "Something went wrong" };
  }
}

export async function logoutAction() {
  await clearSession();
  redirect("/login");
}
