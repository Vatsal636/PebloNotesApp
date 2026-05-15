import { prisma } from "@/lib/prisma";

export async function getDashboardInsights(userId: string) {
  // 1. Basic Stats
  const [activeNotesCount, archivedNotesCount, tagsCount, aiUsageCount] = await Promise.all([
    prisma.note.count({ where: { userId, isArchived: false } }),
    prisma.note.count({ where: { userId, isArchived: true } }),
    prisma.tag.count({ where: { userId } }),
    prisma.aIUsage.count({ where: { userId } }),
  ]);

  // 2. Recent Notes (last 5 edited)
  const recentNotes = await prisma.note.findMany({
    where: { userId, isArchived: false },
    orderBy: { updatedAt: "desc" },
    take: 5,
    select: { id: true, title: true, updatedAt: true },
  });

  // 3. Most Used Tags
  const topTags = await prisma.tag.findMany({
    where: { userId },
    include: {
      _count: {
        select: { notes: true },
      },
    },
    orderBy: {
      notes: {
        _count: "desc",
      },
    },
    take: 5,
  });

  const formattedTopTags = topTags.map(tag => ({
    name: tag.name,
    count: tag._count.notes,
  })).filter(tag => tag.count > 0);

  // 4. Weekly Activity Chart Data
  // Get logs from the last 7 days
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const logs = await prisma.activityLog.findMany({
    where: {
      userId,
      createdAt: {
        gte: sevenDaysAgo,
      },
    },
    select: {
      createdAt: true,
    },
  });

  // Group by day
  const activityByDay: Record<string, number> = {};
  
  // Initialize last 7 days with 0
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    activityByDay[dateStr] = 0;
  }

  logs.forEach(log => {
    const dateStr = log.createdAt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    if (activityByDay[dateStr] !== undefined) {
      activityByDay[dateStr]++;
    }
  });

  // Convert to array and reverse to get chronological order
  const chartData = Object.entries(activityByDay)
    .map(([date, count]) => ({ date, activity: count }))
    .reverse();

  return {
    stats: {
      activeNotes: activeNotesCount,
      archivedNotes: archivedNotesCount,
      tagsCount,
      aiUsageCount,
    },
    recentNotes,
    topTags: formattedTopTags,
    chartData,
  };
}
