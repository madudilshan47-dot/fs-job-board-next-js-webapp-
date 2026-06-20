"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

const profileSchema = z.object({
  skills: z.string().optional(),
  education: z.string().optional(),
  experience: z.string().optional(),
  cvUrl: z.string().optional(),
});

export async function updateProfileAction(prevState: any, formData: FormData) {
  try {
    const session = await getSession();
    if (!session || session.role !== "CANDIDATE") {
      return { error: "Unauthorized" };
    }

    const rawData = Object.fromEntries(formData);
    const parsed = profileSchema.safeParse(rawData);

    if (!parsed.success) {
      return { error: "Invalid data provided" };
    }

    await prisma.profile.update({
      where: { userId: session.id },
      data: parsed.data,
    });

    revalidatePath("/candidate/profile");
    return { success: true, message: "Profile updated successfully!" };
  } catch (error) {
    return { error: "Failed to update profile" };
  }
}

export async function applyForJobAction(jobId: string) {
  try {
    const session = await getSession();
    if (!session || session.role !== "CANDIDATE") {
      return { error: "Unauthorized" };
    }

    // Check if profile exists and has enough details (optional, but good practice)
    const profile = await prisma.profile.findUnique({
      where: { userId: session.id },
    });

    if (!profile) {
      return { error: "Please complete your profile first" };
    }

    // Check if already applied
    const existing = await prisma.application.findUnique({
      where: {
        candidateId_jobId: {
          candidateId: session.id,
          jobId: jobId,
        },
      },
    });

    if (existing) {
      return { error: "You have already applied for this job" };
    }

    await prisma.application.create({
      data: {
        candidateId: session.id,
        jobId: jobId,
        status: "APPLIED",
      },
    });

    revalidatePath("/jobs");
    revalidatePath("/candidate");
    
    return { success: true };
  } catch (error) {
    return { error: "Failed to submit application" };
  }
}
