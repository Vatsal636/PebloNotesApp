import Link from "next/link";
import { FileEdit } from "lucide-react";

interface RecentNotesProps {
  notes: {
    id: string;
    title: string;
    updatedAt: Date;
  }[];
}

export function RecentNotes({ notes }: RecentNotesProps) {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-full transition-all hover:shadow-md">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">Recently Edited</h3>
      
      {notes.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
          <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-3">
            <FileEdit className="w-6 h-6 text-slate-300 dark:text-slate-600" />
          </div>
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">No recent notes</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Create a note to see it here.</p>
        </div>
      ) : (
        <div className="space-y-3 flex-1 overflow-y-auto pr-1 scrollbar-hide">
          {notes.map((note) => (
            <Link 
              key={note.id} 
              href={`/dashboard/notes/${note.id}`}
              className="group block p-3 rounded-lg border border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all"
            >
              <div className="flex justify-between items-start gap-4">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate flex-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">
                  {note.title || "Untitled Note"}
                </p>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 whitespace-nowrap mt-0.5">
                  {new Date(note.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
