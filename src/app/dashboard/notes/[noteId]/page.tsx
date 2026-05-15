import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { NoteEditor } from "@/components/notes/note-editor";

export default async function NotePage({ params }: { params: Promise<{ noteId: string }> }) {
  const { noteId } = await params;
  
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const note = await prisma.note.findUnique({
    where: { 
      id: noteId,
      userId: session.user.id,
    },
    include: {
      tags: true,
      aiOutputs: {
        orderBy: { createdAt: "desc" },
      },
    }
  });

  if (!note) {
    redirect("/dashboard");
  }

  return <NoteEditor key={note.id} initialNote={note} />;
}
