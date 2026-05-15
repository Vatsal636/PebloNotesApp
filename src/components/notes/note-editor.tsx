"use client";

import { useState, useEffect, useCallback } from "react";
import { updateNote } from "@/actions/notes";
import { TagInput } from "./tag-input";
import { AIPanel, AIOutputRecord } from "./ai-panel";
import { SharePanel } from "./share-panel";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";

interface Note {
  id: string;
  title: string;
  content: string;
  category: string | null;
  isArchived: boolean;
  isPublic: boolean;
  publicSlug: string | null;
  tags: { name: string }[];
  aiOutputs?: AIOutputRecord[];
  lastSavedAt: Date | null;
}

interface NoteEditorProps {
  initialNote: Note;
}

type SaveStatus = "idle" | "saving" | "saved" | "error";

export function NoteEditor({ initialNote }: NoteEditorProps) {
  const [title, setTitle] = useState(initialNote.title);
  const [content, setContent] = useState(initialNote.content);
  const [tags, setTags] = useState<string[]>(initialNote.tags.map((t) => t.name));
  const [status, setStatus] = useState<SaveStatus>("idle");

  const saveNote = useCallback(async (currentTitle: string, currentContent: string, currentTags: string[]) => {
    setStatus("saving");
    const result = await updateNote({
      id: initialNote.id,
      title: currentTitle,
      content: currentContent,
      tags: currentTags,
    });
    
    if (result.error) {
      setStatus("error");
    } else {
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 2000);
    }
  }, [initialNote.id]);


  // Debounced autosave
  useEffect(() => {
    if (
      title !== initialNote.title || 
      content !== initialNote.content || 
      JSON.stringify(tags) !== JSON.stringify(initialNote.tags.map(t => t.name))
    ) {
      const handler = setTimeout(() => {
        saveNote(title, content, tags);
      }, 1000); // 1s debounce

      return () => clearTimeout(handler);
    }
  }, [title, content, tags, initialNote, saveNote]);

  // Keyboard shortcut Ctrl/Cmd + S
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        saveNote(title, content, tags);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [title, content, tags, saveNote]);

  const handleApplyTitle = (newTitle: string) => {
    setTitle(newTitle);
    saveNote(newTitle, content, tags);
  };

  return (
    <div className="flex h-full w-full overflow-hidden bg-white dark:bg-slate-950">
      <div className="flex flex-col flex-1 h-full">
        <div className="flex items-center justify-between px-8 py-4 border-b border-gray-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-slate-400">
            {status === "saving" && <><Loader2 className="w-4 h-4 animate-spin text-blue-500 dark:text-blue-400" /> Saving...</>}
            {status === "saved" && <><CheckCircle2 className="w-4 h-4 text-green-500 dark:text-green-400" /> Saved</>}
            {status === "error" && <><AlertCircle className="w-4 h-4 text-red-500 dark:text-red-400" /> Failed to save</>}
            {status === "idle" && initialNote.lastSavedAt && `Last saved at ${new Date(initialNote.lastSavedAt).toLocaleTimeString()}`}
          </div>
          <div>
            <SharePanel 
              noteId={initialNote.id} 
              initialIsPublic={initialNote.isPublic} 
              initialPublicSlug={initialNote.publicSlug} 
            />
          </div>
        </div>
        
        <div className="flex-1 p-8 overflow-y-auto space-y-6 scrollbar-hide">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note Title"
            className="w-full text-4xl font-bold text-gray-900 dark:text-slate-100 border-none outline-none placeholder:text-gray-300 dark:placeholder:text-slate-700 focus:ring-0 bg-transparent transition-all"
          />
          
          <div className="max-w-md">
            <TagInput tags={tags} onChange={setTags} />
          </div>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing your note here..."
            className="w-full h-[60vh] text-lg text-gray-700 dark:text-slate-300 resize-none border-none outline-none placeholder:text-gray-400 dark:placeholder:text-slate-600 focus:ring-0 bg-transparent transition-all leading-relaxed"
          />
        </div>
      </div>
      
      {/* AI Panel Sidebar */}
      <div className="w-80 h-full flex-shrink-0 border-l border-gray-100 dark:border-slate-800">
        <AIPanel 
          noteId={initialNote.id} 
          contentLength={content.length}
          outputs={initialNote.aiOutputs || []}
          onApplyTitle={handleApplyTitle}
        />
      </div>
    </div>
  );
}
