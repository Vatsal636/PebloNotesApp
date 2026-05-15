"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  disabled?: boolean;
}

export function TagInput({ tags, onChange, disabled }: TagInputProps) {
  const [input, setInput] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const newTag = input.trim().toLowerCase();
      if (newTag && !tags.includes(newTag)) {
        onChange([...tags, newTag]);
      }
      setInput("");
    } else if (e.key === "Backspace" && !input && tags.length > 0) {
      onChange(tags.slice(0, -1));
    }
  };

  const removeTag = (tagToRemove: string) => {
    if (disabled) return;
    onChange(tags.filter((t) => t !== tagToRemove));
  };

  return (
    <div className="flex flex-wrap items-center gap-2 p-1 border border-gray-200 dark:border-slate-800 rounded-md bg-white dark:bg-slate-900 focus-within:ring-2 focus-within:ring-blue-500 transition-all">
      {tags.map((tag) => (
        <span
          key={tag}
          className="flex items-center gap-1 px-2 py-1 text-sm text-blue-800 dark:text-blue-200 bg-blue-100 dark:bg-blue-900/40 rounded-md transition-colors"
        >
          {tag}
          <button
            type="button"
            disabled={disabled}
            onClick={() => removeTag(tag)}
            className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-200 focus:outline-none disabled:opacity-50 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={tags.length === 0 ? "Add tags..." : ""}
        disabled={disabled}
        className="flex-1 min-w-[100px] px-2 py-1 text-sm bg-transparent outline-none disabled:opacity-50 text-slate-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500"
      />
    </div>
  );
}
