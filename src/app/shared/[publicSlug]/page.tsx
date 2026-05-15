import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Tag } from "lucide-react";

export default async function SharedNotePage({ params }: { params: Promise<{ publicSlug: string }> }) {
  const { publicSlug } = await params;

  const note = await prisma.note.findUnique({
    where: { 
      publicSlug: publicSlug,
      isPublic: true,
      isArchived: false,
    },
    include: {
      tags: true,
      user: { select: { name: true } },
      aiOutputs: {
        where: { type: "SUMMARY" },
        orderBy: { createdAt: "desc" },
        take: 1,
      }
    }
  });

  if (!note) {
    notFound();
  }

  const latestSummary = note.aiOutputs[0];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in duration-500">
          
          <div className="px-8 py-10 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6 tracking-tight">{note.title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1">
                <span>Shared by <span className="font-semibold text-slate-700 dark:text-slate-300">{note.user?.name || "Anonymous"}</span></span>
              </div>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <div>
                Updated {new Date(note.updatedAt).toLocaleDateString(undefined, { dateStyle: 'long' })}
              </div>
            </div>

            {note.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {note.tags.map((tag) => (
                  <span key={tag.id} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                    <Tag className="w-3 h-3" />
                    {tag.name}
                  </span>
                ))}
              </div>
            )}
          </div>

          {latestSummary && (
            <div className="px-8 py-6 bg-indigo-50/50 dark:bg-indigo-950/20 border-b border-indigo-100 dark:border-indigo-900/30">
              <h4 className="text-[10px] font-bold text-indigo-800 dark:text-indigo-400 uppercase tracking-[0.2em] mb-3">AI Summary</h4>
              <p className="text-sm text-indigo-900/80 dark:text-indigo-300/80 leading-relaxed italic">{latestSummary.content}</p>
            </div>
          )}

          <div className="p-8 md:p-12">
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <div className="whitespace-pre-wrap text-slate-700 dark:text-slate-300 text-lg leading-relaxed font-serif">
                {note.content}
              </div>
            </div>
          </div>
          
        </div>
        
        <div className="mt-12 text-center text-sm text-slate-400 dark:text-slate-600 font-medium tracking-wide uppercase">
          Powered by <span className="text-indigo-500 dark:text-indigo-400">Peblo AI</span>
        </div>
      </div>
    </div>
  );
}
