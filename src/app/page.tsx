import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-white dark:bg-slate-950 transition-colors duration-500 overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px] dark:bg-blue-600/5" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[120px] dark:bg-indigo-600/5" />
      </div>

      <main className="max-w-4xl space-y-10 z-10 animate-in fade-in zoom-in duration-1000">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">
          <Sparkles className="w-3 h-3" />
          Next-Gen Note Taking
        </div>

        <h1 className="text-6xl md:text-7xl font-black tracking-tight text-slate-900 dark:text-slate-100 leading-tight">
          Peblo <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">AI Notes</span> Workspace
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
          A premium Notion-lite workspace supercharged with Google Gemini. 
          Capture ideas, organize effortlessly, and unlock insights automatically.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-6">
          <Link 
            href="/dashboard"
            className="group flex items-center gap-2 px-8 py-4 text-lg font-bold text-white transition-all bg-blue-600 rounded-2xl hover:bg-blue-700 hover:scale-105 active:scale-95 shadow-xl shadow-blue-500/25"
          >
            Start Writing Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            href="/login"
            className="px-8 py-4 text-lg font-bold transition-all border-2 border-slate-200 dark:border-slate-800 rounded-2xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700"
          >
            Sign In
          </Link>
        </div>

        <div className="pt-12 flex items-center justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
           <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 italic text-xl">
              PEBLO
           </div>
           <div className="h-4 w-px bg-slate-300 dark:bg-slate-700" />
           <div className="flex items-center gap-2 font-medium text-slate-600 dark:text-slate-400">
              Next.js 15
           </div>
           <div className="h-4 w-px bg-slate-300 dark:bg-slate-700" />
           <div className="flex items-center gap-2 font-medium text-slate-600 dark:text-slate-400">
              Prisma
           </div>
        </div>
      </main>
    </div>
  );
}
