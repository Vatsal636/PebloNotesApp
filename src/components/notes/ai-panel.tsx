"use client";

import { useState } from "react";
import { Sparkles, CheckSquare, AlignLeft, Type, Loader2 } from "lucide-react";
import { processNoteAI } from "@/actions/ai";
import { AIMode } from "@/lib/validators/ai";

export interface AIOutputRecord {
  id: string;
  type: string;
  content: string;
  structuredJson: unknown;
  createdAt: Date;
}

interface AIResultAll {
  summary?: string;
  action_items?: string[];
  suggested_title?: string;
}

interface AIPanelProps {
  noteId: string;
  contentLength: number;
  outputs: AIOutputRecord[];
  onApplyTitle?: (title: string) => void;
}

export function AIPanel({ noteId, contentLength, outputs, onApplyTitle }: AIPanelProps) {
  const [loadingMode, setLoadingMode] = useState<AIMode | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (mode: AIMode) => {
    setLoadingMode(mode);
    setError(null);
    const result = await processNoteAI({ noteId, mode });
    if (result.error) {
      setError(result.error);
    }
    setLoadingMode(null);
  };

  const isEnabled = contentLength >= 10;

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-900/50">
      <div className="p-4 border-b border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <h3 className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
          <Sparkles className="w-5 h-5 text-indigo-500" />
          AI Assistant
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {isEnabled ? "Generate insights from your note." : "Add more content to use AI."}
        </p>
      </div>

      <div className="p-4 grid grid-cols-2 gap-2 border-b border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <button
          disabled={!isEnabled || loadingMode !== null}
          onClick={() => handleGenerate("SUMMARY")}
          className="flex flex-col items-center justify-center p-3 text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 transition-all"
        >
          {loadingMode === "SUMMARY" ? <Loader2 className="w-4 h-4 animate-spin mb-1" /> : <AlignLeft className="w-4 h-4 mb-1 text-slate-500 dark:text-slate-400" />}
          Summary
        </button>
        <button
          disabled={!isEnabled || loadingMode !== null}
          onClick={() => handleGenerate("ACTION_ITEMS")}
          className="flex flex-col items-center justify-center p-3 text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 transition-all"
        >
          {loadingMode === "ACTION_ITEMS" ? <Loader2 className="w-4 h-4 animate-spin mb-1" /> : <CheckSquare className="w-4 h-4 mb-1 text-slate-500 dark:text-slate-400" />}
          Action Items
        </button>
        <button
          disabled={!isEnabled || loadingMode !== null}
          onClick={() => handleGenerate("TITLE_SUGGESTION")}
          className="flex flex-col items-center justify-center p-3 text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 transition-all"
        >
          {loadingMode === "TITLE_SUGGESTION" ? <Loader2 className="w-4 h-4 animate-spin mb-1" /> : <Type className="w-4 h-4 mb-1 text-slate-500 dark:text-slate-400" />}
          Suggest Title
        </button>
        <button
          disabled={!isEnabled || loadingMode !== null}
          onClick={() => handleGenerate("ALL")}
          className="flex flex-col items-center justify-center p-3 text-sm text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-md hover:bg-indigo-100 dark:hover:bg-indigo-900/40 disabled:opacity-50 transition-all font-medium"
        >
          {loadingMode === "ALL" ? <Loader2 className="w-4 h-4 animate-spin mb-1" /> : <Sparkles className="w-4 h-4 mb-1 text-indigo-500 dark:text-indigo-400" />}
          Generate All
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {error && (
          <div className="p-3 text-sm text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-md">
            {error}
          </div>
        )}

        {outputs.length === 0 ? (
          <div className="text-center text-sm text-slate-400 dark:text-slate-600 py-8">
            No AI outputs yet.
          </div>
        ) : (
          outputs.map((output) => (
            <div key={output.id} className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-sm transition-all hover:shadow-md">
              <div className="flex items-center justify-between mb-3 border-b border-slate-100 dark:border-slate-800 pb-2">
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  {output.type.replace("_", " ")}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">
                  {new Date(output.createdAt).toLocaleTimeString()}
                </span>
              </div>

              {output.type === "SUMMARY" && (
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{output.content}</p>
              )}

              {output.type === "ACTION_ITEMS" && (
                <ul className="space-y-1.5">
                  {output.structuredJson ? (
                    (output.structuredJson as string[]).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <CheckSquare className="w-4 h-4 mt-0.5 text-slate-400 dark:text-slate-500 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{output.content}</li>
                  )}
                </ul>
              )}

              {output.type === "TITLE_SUGGESTION" && (
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">&quot;{output.content}&quot;</p>
                  {onApplyTitle && (
                    <button
                      onClick={() => onApplyTitle(output.content)}
                      className="self-start px-3 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 rounded hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
                    >
                      Apply Title
                    </button>
                  )}
                </div>
              )}

              {output.type === "OTHER" && !!output.structuredJson && (
                <div className="space-y-4">
                  {(output.structuredJson as AIResultAll).suggested_title && (
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Suggested Title</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-slate-900 dark:text-slate-100">&quot;{(output.structuredJson as AIResultAll).suggested_title}&quot;</span>
                        {onApplyTitle && (
                          <button
                            onClick={() => onApplyTitle((output.structuredJson as AIResultAll).suggested_title!)}
                            className="px-2 py-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 rounded hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
                          >
                            Apply
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                  {(output.structuredJson as AIResultAll).summary && (
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Summary</span>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{(output.structuredJson as AIResultAll).summary}</p>
                    </div>
                  )}
                  {(output.structuredJson as AIResultAll).action_items && (output.structuredJson as AIResultAll).action_items!.length > 0 && (
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Action Items</span>
                      <ul className="space-y-1.5">
                        {(output.structuredJson as AIResultAll).action_items!.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                            <CheckSquare className="w-4 h-4 mt-0.5 text-slate-400 dark:text-slate-500 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
      <div className="p-3 text-center border-t border-gray-200 dark:border-slate-800">
        <p className="text-[10px] text-slate-400 dark:text-slate-500">AI output is saved with this note.</p>
      </div>
    </div>
  );
}
