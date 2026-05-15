"use client";

import { useState } from "react";
import { Globe, Lock, Copy, Check, Loader2 } from "lucide-react";
import { toggleNoteShare } from "@/actions/share";

interface SharePanelProps {
  noteId: string;
  initialIsPublic: boolean;
  initialPublicSlug: string | null;
}

export function SharePanel({ noteId, initialIsPublic, initialPublicSlug }: SharePanelProps) {
  const [isPublic, setIsPublic] = useState(initialIsPublic);
  const [publicSlug, setPublicSlug] = useState(initialPublicSlug);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = async () => {
    setIsLoading(true);
    const newIsPublic = !isPublic;
    const result = await toggleNoteShare({ noteId, isPublic: newIsPublic });
    
    if (!result.error && result.data) {
      setIsPublic(result.data.isPublic);
      setPublicSlug(result.data.publicSlug);
    }
    setIsLoading(false);
  };

  const handleCopy = () => {
    if (publicSlug) {
      const url = `${window.location.origin}/shared/${publicSlug}`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md border transition-all ${
          isPublic 
            ? "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/30" 
            : "bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
        }`}
      >
        {isPublic ? <Globe className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
        {isPublic ? "Public" : "Share"}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 rounded-lg shadow-xl border border-slate-200 dark:border-slate-800 p-4 z-50 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Share Note</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isPublic ? "Anyone with the link can view." : "Only you can access this note."}
                </p>
              </div>
              <button
                onClick={handleToggle}
                disabled={isLoading}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 ${
                  isPublic ? "bg-green-500" : "bg-slate-300 dark:bg-slate-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isPublic ? "translate-x-6" : "translate-x-1"
                  }`}
                />
                {isLoading && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-3 h-3 text-slate-500 animate-spin" />
                  </span>
                )}
              </button>
            </div>

            {isPublic && publicSlug && (
              <div className="mt-4 animate-in slide-in-from-top-2 duration-300">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Public Link</label>
                <div className="flex items-center gap-2">
                  <input
                    readOnly
                    value={`${typeof window !== 'undefined' ? window.location.origin : ''}/shared/${publicSlug}`}
                    className="flex-1 text-xs p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded text-slate-600 dark:text-slate-400 outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <button
                    onClick={handleCopy}
                    className="p-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    title="Copy link"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-600 dark:text-green-400" /> : <Copy className="w-4 h-4 text-slate-600 dark:text-slate-400" />}
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
