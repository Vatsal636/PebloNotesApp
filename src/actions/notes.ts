"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { UpdateNoteSchema } from "@/lib/validators/note";
import { revalidatePath } from "next/cache";

export async function createNote() {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  try {
    const note = await prisma.note.create({
      data: {
        title: "Untitled Note",
        content: "",
        userId: session.user.id,
      },
    });

    revalidatePath("/dashboard");
    return { data: note };
  } catch (error) {
    console.error("Error creating note:", error);
    return { error: "Failed to create note" };
  }
}

export async function updateNote(input: unknown) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  const validatedData = UpdateNoteSchema.safeParse(input);
  if (!validatedData.success) {
    return { error: "Invalid data" };
  }

  const { id, tags, ...updateData } = validatedData.data;

  try {
    // Ensure the note belongs to the user
    const existingNote = await prisma.note.findUnique({
      where: { id, userId: session.user.id },
    });

    if (!existingNote) {
      return { error: "Note not found or unauthorized" };
    }

    // Update note data
    const updatedNote = await prisma.note.update({
      where: { id },
      data: {
        ...updateData,
        lastSavedAt: new Date(),
        ...(tags !== undefined && {
          tags: {
            // Re-sync tags: disconnect all, then connect/create the requested ones.
            // A more complex approach is needed since Tags are User-scoped entities.
            // Let's do it below manually for simplicity and correctness.
          }
        })
      },
    });

    // Handle tag relationships manually
    if (tags !== undefined) {
      // 1. Clear existing tags for this note
      await prisma.note.update({
        where: { id },
        data: {
          tags: {
            set: [], // clear all existing relations
          }
        }
      });

      // 2. Upsert each tag and connect it to the note
      for (const tagName of tags) {
        if (!tagName.trim()) continue;
        
        await prisma.tag.upsert({
          where: {
            name_userId: {
              name: tagName.trim(),
              userId: session.user.id,
            }
          },
          update: {
            notes: {
              connect: { id: updatedNote.id }
            }
          },
          create: {
            name: tagName.trim(),
            userId: session.user.id,
            notes: {
              connect: { id: updatedNote.id }
            }
          }
        });
      }
    }

    revalidatePath("/dashboard");
    return { data: updatedNote };
  } catch (error) {
    console.error("Error updating note:", error);
    return { error: "Failed to update note" };
  }
}

export async function toggleArchiveNote(id: string, isArchived: boolean) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  try {
    const note = await prisma.note.update({
      where: { id, userId: session.user.id },
      data: { isArchived },
    });

    revalidatePath("/dashboard");
    return { data: note };
  } catch {
    return { error: "Failed to archive note" };
  }
}

export async function deleteNote(id: string) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  try {
    await prisma.note.delete({
      where: { id, userId: session.user.id },
    });

    revalidatePath("/dashboard");
    return { success: true };
  } catch {
    return { error: "Failed to delete note" };
  }
}
