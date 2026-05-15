import { auth, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NotesSidebar } from "@/components/notes/notes-sidebar";
import { LogOut } from "lucide-react";
import { redirect } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const notes = await prisma.note.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    include: { tags: true },
  });

  return (
    <div className="flex h-screen overflow-hidden bg-white dark:bg-slate-950">
      {/* Sidebar Area: Notes list + bottom user profile */}
      <div className="flex flex-col w-80 border-r border-gray-200 dark:border-slate-800">
        <div className="flex-1 overflow-hidden">
          <NotesSidebar notes={notes} userName={session.user.name || "User"} />
        </div>
        
        {/* User Profile & Logout - Fixed at bottom of sidebar column */}
        <div className="p-4 border-t border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900/50 mt-auto">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-900 dark:text-slate-100 truncate flex-1">
              {session.user.name || "User"}
            </div>
            <ThemeToggle />
          </div>
          <div className="mb-4 text-xs text-gray-500 dark:text-slate-400 truncate">
            {session.user.email}
          </div>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <button
              type="submit"
              className="flex items-center w-full gap-2 px-3 py-2 text-sm text-red-600 transition-colors rounded-md hover:bg-red-50 dark:hover:bg-red-950/30"
            >
              <LogOut className="w-4 h-4" />
              Log out
            </button>
          </form>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden bg-white dark:bg-slate-950">
        {children}
      </main>
    </div>
  );
}
