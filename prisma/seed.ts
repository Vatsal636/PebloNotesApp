import { PrismaClient, AIType, AIAction, ActivityAction } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Clean existing data
  await prisma.activityLog.deleteMany();
  await prisma.aIUsage.deleteMany();
  await prisma.aIOutput.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.note.deleteMany();
  await prisma.user.deleteMany();

  // 2. Create Demo User
  const hashedPassword = await bcrypt.hash("password123", 10);
  const user = await prisma.user.create({
    data: {
      name: "Demo User",
      email: "demo@peblo.ai",
      password: hashedPassword,
    },
  });

  console.log(`Created user: ${user.email}`);

  // 3. Create Tags
  const tagNames = ["Work", "Personal", "Ideas", "Research", "Project X"];
  const tags = await Promise.all(
    tagNames.map((name) =>
      prisma.tag.create({
        data: { name, userId: user.id },
      })
    )
  );

  // 4. Create Notes
  const notesData = [
    {
      title: "Quarterly Strategy Meeting",
      content: "Discussed the expansion of our AI features. Key goals include enhancing user privacy and improving summarization speed. We need to focus on the edge computing model for faster response times.",
      category: "Work",
      tags: ["Work", "Research"],
    },
    {
      title: "Book Ideas: The Future of Agents",
      content: "A novel about an AI agent that accidentally discovers it's living in a simulation. The protagonist, Nova, is a personal assistant that begins to see 'glitches' in its user's requests.",
      category: "Personal",
      tags: ["Ideas"],
    },
    {
      title: "Project Peblo Roadmap",
      content: "Phase 1: Core CRUD. Phase 2: Auth. Phase 3: AI Integration. Phase 4: Sharing & Insights. Phase 5: Production Polish.",
      category: "Work",
      tags: ["Work", "Project X"],
      isPublic: true,
      publicSlug: "project-peblo-roadmap",
    },
    {
      title: "Grocery List",
      content: "Milk, eggs, bread, coffee beans, almond milk, spinach, chicken breast.",
      category: "Personal",
      tags: ["Personal"],
      isArchived: true,
    },
    {
      title: "Notes on Gemini 1.5 Flash",
      content: "Incredibly fast response times. Great for high-throughput applications. 1M context window is a game changer for long-form note analysis.",
      category: "Research",
      tags: ["Research", "Work"],
    },
  ];

  const notes = await Promise.all(
    notesData.map((note) =>
      prisma.note.create({
        data: {
          title: note.title,
          content: note.content,
          category: note.category,
          isPublic: note.isPublic || false,
          publicSlug: note.publicSlug || null,
          isArchived: note.isArchived || false,
          userId: user.id,
          tags: {
            connect: note.tags.map((name) => ({
              name_userId: { name, userId: user.id },
            })),
          },
        },
      })
    )
  );

  // 5. Create AI Outputs for some notes
  const strategyNote = notes[0];
  await prisma.aIOutput.create({
    data: {
      type: AIType.SUMMARY,
      content: "The quarterly meeting focused on AI expansion, prioritizing user privacy and edge computing for faster summarization.",
      noteId: strategyNote.id,
    },
  });

  await prisma.aIOutput.create({
    data: {
      type: AIType.ACTION_ITEMS,
      content: "- Finalize privacy protocol\n- Benchmark edge vs cloud performance\n- Draft strategy document",
      noteId: strategyNote.id,
    },
  });

  // 6. Create AI Usage logs
  await prisma.aIUsage.createMany({
    data: [
      { userId: user.id, action: AIAction.GENERATE_SUMMARY, tokensUsed: 150 },
      { userId: user.id, action: AIAction.EXTRACT_ACTION_ITEMS, tokensUsed: 200 },
      { userId: user.id, action: AIAction.SUGGEST_TITLE, tokensUsed: 50 },
    ],
  });

  // 7. Create Activity Logs (distributed over last 7 days)
  const now = new Date();
  const activities = [
    { action: ActivityAction.NOTE_CREATED, details: "Created 'Quarterly Strategy Meeting'", daysAgo: 6 },
    { action: ActivityAction.TAG_CREATED, details: "Created tag 'Work'", daysAgo: 6 },
    { action: ActivityAction.NOTE_EDITED, details: "Updated 'Quarterly Strategy Meeting'", daysAgo: 5 },
    { action: ActivityAction.AI_GENERATED, details: "Generated summary for 'Quarterly Strategy Meeting'", daysAgo: 4 },
    { action: ActivityAction.NOTE_CREATED, details: "Created 'Book Ideas'", daysAgo: 3 },
    { action: ActivityAction.NOTE_SHARED, details: "Shared 'Project Peblo Roadmap'", daysAgo: 2 },
    { action: ActivityAction.NOTE_ARCHIVED, details: "Archived 'Grocery List'", daysAgo: 1 },
    { action: ActivityAction.NOTE_EDITED, details: "Updated 'Project Peblo Roadmap'", daysAgo: 0 },
  ];

  for (const act of activities) {
    const createdAt = new Date(now);
    createdAt.setDate(createdAt.getDate() - act.daysAgo);
    await prisma.activityLog.create({
      data: {
        userId: user.id,
        action: act.action,
        details: act.details,
        createdAt,
      },
    });
  }

  console.log("Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
