# Peblo AI Notes Workspace

![Peblo AI Logo](https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/www/public/og.png)

Peblo AI is a premium, production-grade AI-powered notes workspace designed to transform the way you capture and organize information. Built with Next.js 15, Google Gemini, and Prisma, it offers a seamless blend of traditional note-taking and cutting-edge artificial intelligence.

## ✨ Key Features

### 🗒️ Core Workspace
- **Rich Note Editor**: A distraction-free environment for capturing ideas.
- **Autosave Intelligence**: Debounced autosaving ensures your work is never lost.
- **Tagging System**: Organize notes with dynamic, searchable tags.
- **Archive Management**: Keep your workspace clean with quick archiving and restoration.

### 🤖 AI Workflows (Powered by Google Gemini)
- **Instant Summaries**: Condense long notes into digestible bullet points.
- **Action Extraction**: Automatically identify tasks and action items from your content.
- **Smart Title Suggestion**: Generate context-aware titles for your notes.
- **Productivity Dashboard**: Track your AI usage and note-taking habits over time.

### 🌐 Secure Sharing
- **Public Note Pages**: Toggle sharing to generate a unique, read-only URL for anyone.
- **SEO Optimized**: Public pages are optimized for readability and search engines.
- **Ownership Control**: Only the note owner can manage sharing settings.

### 🎨 Premium UI/UX
- **Dark Mode Support**: System-aware theme switching for comfortable night writing.
- **Glassmorphism Design**: Modern, translucent interfaces with smooth transitions.
- **Responsive Layout**: Seamless experience across mobile, tablet, and desktop.

## 🛠️ Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Intelligence**: [Google Gemini 1.5 Flash](https://deepmind.google/technologies/gemini/)
- **Database**: [PostgreSQL](https://www.postgresql.org/) (via Neon/Supabase)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Authentication**: [Auth.js](https://authjs.dev/) (NextAuth v5)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & [Lucide Icons](https://lucide.dev/)

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 20+ installed
- A PostgreSQL database (local or cloud)
- A Google Gemini API Key

### 2. Installation
```bash
git clone https://github.com/your-username/peblo-ai-notes.git
cd peblo-ai-notes
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory and add the following:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/peblo"

# Authentication
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# AI Integration
GEMINI_API_KEY="your-gemini-api-key"
```

### 4. Database Initialization & Seeding
Peblo comes with a comprehensive seeding script to get you started with demo data.

```bash
# Push schema to database
npx prisma db push

# Generate Prisma Client
npx prisma generate

# Seed the database with demo account and notes
npm run seed
```

**Demo Credentials:**
- **Email**: `demo@peblo.ai`
- **Password**: `password123`

### 5. Start Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🧪 Development & Testing

- **Linting**: `npm run lint`
- **Type Checking**: `npx tsc --noEmit`
- **Prisma Studio**: `npx prisma studio` (Visual database management)

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---
Built with ❤️ by the Peblo AI Team.
