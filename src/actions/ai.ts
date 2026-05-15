"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { GenerateAIRequestSchema, AIMode } from "@/lib/validators/ai";
import { generateNoteAI } from "@/lib/ai/gemini";
import { revalidatePath } from "next/cache";

function getAIType(mode: AIMode) {
  switch (mode) {
    case "SUMMARY": return "SUMMARY";
    case "ACTION_ITEMS": return "ACTION_ITEMS";
    case "TITLE_SUGGESTION": return "TITLE_SUGGESTION";
    case "ALL": return "OTHER";
    default: return "OTHER";
  }
}

function getAIAction(mode: AIMode) {
  switch (mode) {
    case "SUMMARY": return "GENERATE_SUMMARY";
    case "ACTION_ITEMS": return "EXTRACT_ACTION_ITEMS";
    case "TITLE_SUGGESTION": return "SUGGEST_TITLE";
    case "ALL": return "OTHER";
    default: return "OTHER";
  }
}

export async function processNoteAI(input: unknown) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  const validatedData = GenerateAIRequestSchema.safeParse(input);
  if (!validatedData.success) {
    return { error: "Invalid data" };
  }

  const { noteId, mode } = validatedData.data;

  try {
    // 1. Verify note belongs to user and get content
    const note = await prisma.note.findUnique({
      where: { id: noteId, userId: session.user.id },
      select: { content: true },
    });

    if (!note) {
      return { error: "Note not found or unauthorized" };
    }

    if (!note.content || note.content.trim().length < 10) {
      return { error: "Note content is too short for AI generation." };
    }

    // 2. Generate AI content
    const aiResponse = await generateNoteAI(note.content, mode);

    if (aiResponse.error) {
      return { error: aiResponse.error };
    }

    const aiType = getAIType(mode);
    const aiAction = getAIAction(mode);
    const content = aiResponse.content || "";
    const structuredJson = aiResponse.structuredJson || null;

    // 3. Save AI Output
    const aiOutput = await prisma.aIOutput.create({
      data: {
        noteId,
        type: aiType,
        content,
        ...(structuredJson && { structuredJson }),
      },
    });

    // 4. Save AI Usage
    await prisma.aIUsage.create({
      data: {
        userId: session.user.id,
        action: aiAction,
        tokensUsed: aiResponse.tokensUsed || 0,
      },
    });

    revalidatePath(`/dashboard/notes/${noteId}`);

    return { data: aiOutput };
  } catch (error) {
    console.error("AI processing error:", error);
    return { error: "An unexpected error occurred during AI generation." };
  }
}
