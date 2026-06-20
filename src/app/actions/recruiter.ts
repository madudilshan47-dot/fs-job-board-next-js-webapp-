"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

const jobSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  company: z.string().min(2, "Company name is required"),
  location: z.string().min(2, "Location is required"),
  category: z.string().min(2, "Category is required"),
  salary: z.string().optional(),
});

export async function createJobAction(prevState: any, formData: FormData) {
  try {
    const session = await getSession();
    if (!session || session.role !== "RECRUITER") {
      return { error: "Unauthorized" };
    }

    const rawData = Object.fromEntries(formData);
    const parsed = jobSchema.safeParse(rawData);

    if (!parsed.success) {
      return { error: (parsed.error as any).errors[0].message };
    }

    const job = await prisma.job.create({
      data: {
        ...parsed.data,
        recruiterId: session.id,
        status: "OPEN",
      },
    });

    revalidatePath("/recruiter");
    revalidatePath("/jobs");
    
    return { success: true, jobId: job.id };
  } catch (error) {
    return { error: "Failed to create job post" };
  }
}

export async function updateApplicationStatusAction(applicationId: string, status: string) {
  try {
    const session = await getSession();
    if (!session || session.role !== "RECRUITER") {
      return { error: "Unauthorized" };
    }

    // Verify recruiter owns this job
    const application = await prisma.application.findUnique({
      where: { id: applicationId },
      include: { job: true }
    });

    if (!application || application.job.recruiterId !== session.id) {
      return { error: "Unauthorized" };
    }

    await prisma.application.update({
      where: { id: applicationId },
      data: { status },
    });

    revalidatePath(`/recruiter/jobs/${application.jobId}`);
    return { success: true };
  } catch (error) {
    return { error: "Failed to update status" };
  }
}
