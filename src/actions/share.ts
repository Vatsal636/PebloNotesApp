"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { ToggleShareSchema } from "@/lib/validators/share";
import { revalidatePath } from "next/cache";

export async function toggleNoteShare(input: unknown) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  const validatedData = ToggleShareSchema.safeParse(input);
  if (!validatedData.success) {
    return { error: "Invalid data" };
  }

  const { noteId, isPublic } = validatedData.data;

  try {
    const note = await prisma.note.findUnique({
      where: { id: noteId, userId: session.user.id },
      select: { isPublic: true, publicSlug: true },
    });

    if (!note) {
      return { error: "Note not found or unauthorized" };
    }

    let slugToUpdate = note.publicSlug;
    if (isPublic && !note.publicSlug) {
      slugToUpdate = crypto.randomUUID();
    }

    const updatedNote = await prisma.note.update({
      where: { id: noteId },
      data: {
        isPublic,
        publicSlug: slugToUpdate,
      },
    });

    // Also log this in activity logs
    await prisma.activityLog.create({
      data: {
        userId: session.user.id,
        action: "NOTE_SHARED",
        details: isPublic ? "Note made public" : "Note made private",
      },
    });

    revalidatePath(`/dashboard/notes/${noteId}`);
    if (updatedNote.publicSlug) {
      revalidatePath(`/shared/${updatedNote.publicSlug}`);
    }

    return { data: updatedNote };
  } catch (error) {
    console.error("Toggle share error:", error);
    return { error: "An unexpected error occurred." };
  }
}
