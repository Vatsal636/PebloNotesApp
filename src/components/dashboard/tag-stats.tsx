import { Hash } from "lucide-react";

interface TagStatsProps {
  tags: {
    name: string;
    count: number;
  }[];
}

export function TagStats({ tags }: TagStatsProps) {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-full transition-all hover:shadow-md">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">Most Used Tags</h3>
      
      {tags.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
          <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-3">
            <Hash className="w-6 h-6 text-slate-300 dark:text-slate-600" />
          </div>
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">No tags yet</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Add tags to organize notes.</p>
        </div>
      ) : (
        <div className="space-y-3 flex-1 overflow-y-auto pr-1 scrollbar-hide">
          {tags.map((tag) => (
            <div 
              key={tag.name} 
              className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 transition-all hover:border-slate-200 dark:hover:border-slate-700"
            >
              <div className="flex items-center gap-2">
                <Hash className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{tag.name}</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-1 bg-white dark:bg-slate-900 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400">
                {tag.count}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
