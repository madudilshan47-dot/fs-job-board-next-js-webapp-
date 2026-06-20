"use server";

import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

export async function updateUserRoleAction(userId: string, newRole: string) {
  try {
    const session = await getSession();
    if (!session || session.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    if (session.id === userId) {
      return { error: "Cannot change your own role" };
    }

    const validRoles = ["CANDIDATE", "RECRUITER", "ADMIN"];
    if (!validRoles.includes(newRole)) {
      return { error: "Invalid role" };
    }

    await prisma.user.update({
      where: { id: userId },
      data: { role: newRole }
    });

    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    return { error: "Failed to update role" };
  }
}

export async function deleteUserAction(userId: string) {
  try {
    const session = await getSession();
    if (!session || session.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    if (session.id === userId) {
      return { error: "Cannot delete your own account" };
    }

    await prisma.user.delete({
      where: { id: userId }
    });

    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    return { error: "Failed to delete user" };
  }
}
