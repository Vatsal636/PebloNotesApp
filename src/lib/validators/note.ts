import { z } from "zod";

export const NoteSchema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  content: z.string(),
  category: z.string().nullable().optional(),
  isArchived: z.boolean().default(false),
  tags: z.array(z.string()).optional(),
});

export const UpdateNoteSchema = NoteSchema.extend({
  id: z.string(),
}).partial({
  title: true,
  content: true,
  category: true,
  isArchived: true,
  tags: true,
});

export type NoteInput = z.infer<typeof NoteSchema>;
export type UpdateNoteInput = z.infer<typeof UpdateNoteSchema>;
