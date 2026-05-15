import { z } from "zod";

export const ToggleShareSchema = z.object({
  noteId: z.string().cuid("Invalid Note ID"),
  isPublic: z.boolean(),
});

export type ToggleShareRequest = z.infer<typeof ToggleShareSchema>;
