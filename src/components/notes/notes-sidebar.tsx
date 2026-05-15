"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Plus, Search, Archive, Trash2, ArchiveRestore } from "lucide-react";
import { createNote, deleteNote, toggleArchiveNote } from "@/actions/notes";

interface Note {
  id: string;
  title: string;
  content: string;
  isArchived: boolean;
  updatedAt: Date;
  tags: { name: string }[];
}

interface NotesSidebarProps {
  notes: Note[];
  userName: string;
}

export function NotesSidebar({ notes, userName }: NotesSidebarProps) {
  const [search, setSearch] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const params = useParams();
  const router = useRouter();
  
  const activeNoteId = params.noteId as string;

  const filteredNotes = notes.filter((note) => {
    const matchesSearch = 
      note.title.toLowerCase().includes(search.toLowerCase()) || 
      note.content.toLowerCase().includes(search.toLowerCase()) ||
      note.tags.some(t => t.name.toLowerCase().includes(search.toLowerCase()));
    
    const matchesArchive = showArchived ? note.isArchived : !note.isArchived;
    
    return matchesSearch && matchesArchive;
  });

  const handleCreateNote = async () => {
    setIsCreating(true);
    const result = await createNote();
    setIsCreating(false);
    if (result.data) {
      router.push(`/dashboard/notes/${result.data.id}`);
    }
  };

  const handleToggleArchive = async (e: React.MouseEvent, id: string, currentlyArchived: boolean) => {
    e.preventDefault(); // prevent navigation
    await toggleArchiveNote(id, !currentlyArchived);
    if (activeNoteId === id && !currentlyArchived) {
      // If we are archiving the currently open note, we might want to navigate away.
      // But for simplicity, we just keep it open.
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.preventDefault(); // prevent navigation
    if (confirm("Are you sure you want to permanently delete this note?")) {
      await deleteNote(id);
      if (activeNoteId === id) {
        router.push('/dashboard');
      }
    }
  };

  return (
    <aside className="flex flex-col w-80 border-r border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/30 h-screen">
      <div className="p-4 border-b border-gray-200 dark:border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-800 dark:text-slate-200 truncate">{userName}&apos;s Workspace</h2>
          <button 
            onClick={handleCreateNote}
            disabled={isCreating}
            className="p-1 text-gray-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md transition-colors disabled:opacity-50"
            title="New Note"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-md text-slate-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div className="flex px-4 py-2 space-x-2 border-b border-gray-200 dark:border-slate-800 text-sm">
        <button
          onClick={() => setShowArchived(false)}
          className={`flex-1 py-1 px-2 rounded-md transition-all ${!showArchived ? 'bg-white dark:bg-slate-800 shadow-sm text-gray-900 dark:text-slate-100 font-medium' : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200'}`}
        >
          Active
        </button>
        <button
          onClick={() => setShowArchived(true)}
          className={`flex-1 py-1 px-2 rounded-md transition-all ${showArchived ? 'bg-white dark:bg-slate-800 shadow-sm text-gray-900 dark:text-slate-100 font-medium' : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200'}`}
        >
          Archived
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {filteredNotes.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-slate-400 text-sm">
            {search ? "No notes found matching your search." : showArchived ? "No archived notes." : "No notes yet. Create one!"}
          </div>
        ) : (
          filteredNotes.map((note) => (
            <Link
              key={note.id}
              href={`/dashboard/notes/${note.id}`}
              className={`group flex flex-col p-3 rounded-lg border transition-all ${
                activeNoteId === note.id 
                  ? "bg-white dark:bg-slate-800 border-blue-200 dark:border-blue-900 shadow-sm ring-1 ring-blue-500 dark:ring-blue-600" 
                  : "bg-transparent border-transparent hover:bg-gray-100 dark:hover:bg-slate-800/50"
              }`}
            >
              <div className="flex items-start justify-between">
                <h3 className={`font-medium truncate pr-2 ${activeNoteId === note.id ? "text-blue-900 dark:text-blue-300" : "text-gray-900 dark:text-slate-200"}`}>
                  {note.title || "Untitled Note"}
                </h3>
                <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => handleToggleArchive(e, note.id, note.isArchived)}
                    className="p-1 text-gray-400 dark:text-slate-500 hover:text-gray-700 dark:hover:text-slate-200 rounded transition-colors"
                    title={note.isArchived ? "Unarchive" : "Archive"}
                  >
                    {note.isArchived ? <ArchiveRestore className="w-3.5 h-3.5" /> : <Archive className="w-3.5 h-3.5" />}
                  </button>
                  {note.isArchived && (
                    <button 
                      onClick={(e) => handleDelete(e, note.id)}
                      className="p-1 text-gray-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400 rounded transition-colors"
                      title="Delete forever"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-1 line-clamp-2">
                {note.content || "No content"}
              </p>
              
              {note.tags.length > 0 && (
                <div className="flex gap-1 mt-2 overflow-hidden flex-wrap">
                  {note.tags.map((tag) => (
                    <span key={tag.name} className="inline-block px-1.5 py-0.5 text-[10px] bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300 rounded-sm">
                      {tag.name}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          ))
        )}
      </div>
    </aside>
  );
}
