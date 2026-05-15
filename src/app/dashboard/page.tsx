import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getDashboardInsights } from "@/lib/dashboard/insights";
import { InsightsCards } from "@/components/dashboard/insights-cards";
import { RecentNotes } from "@/components/dashboard/recent-notes";
import { TagStats } from "@/components/dashboard/tag-stats";
import { ActivityChart } from "@/components/dashboard/activity-chart";

export default async function Dashboard() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const data = await getDashboardInsights(session.user.id);

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/50 p-8 scrollbar-hide">
      <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">Workspace Insights</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Here&apos;s a summary of your note-taking activity.</p>
        </div>

        <InsightsCards stats={data.stats} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ActivityChart data={data.chartData} />
          </div>
          <div className="flex flex-col gap-8">
            <div className="flex-1">
              <RecentNotes notes={data.recentNotes} />
            </div>
            <div className="flex-1">
              <TagStats tags={data.topTags} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
