import { z } from "zod";

export const AIModeEnum = z.enum(["SUMMARY", "ACTION_ITEMS", "TITLE_SUGGESTION", "ALL"]);

export const GenerateAIRequestSchema = z.object({
  noteId: z.string().cuid("Invalid Note ID"),
  mode: AIModeEnum,
});

export type AIMode = z.infer<typeof AIModeEnum>;
export type GenerateAIRequest = z.infer<typeof GenerateAIRequestSchema>;
