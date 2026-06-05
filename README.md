# 📚 Quizly - Study Buddy Quiz Platform

A modern, full-stack quiz/study application built with TanStack Start, Supabase, and deployed on Vercel.

![TanStack Start](https://img.shields.io/badge/TanStack%20Start-1.167-blue)
![React](https://img.shields.io/badge/React-19-blue)
![Supabase](https://img.shields.io/badge/Supabase-Postgres-green)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-black)

---

## ✨ Features

- 🔐 **Authentication**: Email/password + Google OAuth via Supabase
- 📝 **Multiple Exams**: Browse and practice from various exam subjects
- ❓ **Interactive Quizzes**: Question-by-question practice with progress tracking
- 📊 **Results & Scoring**: Instant feedback with explanations
- 👤 **User Profiles**: Auto-created profiles linked to auth
- 🔒 **Row Level Security**: Secure data access with Postgres RLS
- 🎨 **Modern UI**: Responsive design with Tailwind CSS and Radix UI
- ⚡ **SSR**: Server-side rendering with TanStack Start

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- A Supabase account
- A Vercel account (for deployment)

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials

# 3. Run migrations in Supabase SQL Editor
# (Copy contents from supabase/migrations/00_complete_schema.sql)

# 4. Start dev server
npm run dev
```

Visit http://localhost:3000

**For detailed setup instructions, see [QUICK_START.md](./QUICK_START.md)**

---

## 📦 Tech Stack

### Frontend
- **Framework**: [TanStack Start](https://tanstack.com/start) (React-based meta-framework)
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **Components**: Radix UI
- **Forms**: React Hook Form + Zod
- **State**: TanStack Query

### Backend
- **Database**: Supabase (Postgres)
- **Authentication**: Supabase Auth
- **API**: TanStack Start server functions
- **ORM**: Supabase client (query builder)

### Deployment
- **Hosting**: Vercel
- **Build**: Vite + Nitro
- **SSR**: TanStack Start with Vercel adapter

---

## 📂 Project Structure

```
study-buddy-quest-86/
├── src/
│   ├── routes/              # TanStack Start file-based routes
│   │   ├── index.tsx        # Landing page
│   │   ├── login.tsx        # Auth page
│   │   ├── exams.index.tsx  # Exam list
│   │   └── ...              # Other routes
│   ├── components/
│   │   ├── layout/          # Layout components (Navbar)
│   │   └── ui/              # Radix UI components
│   ├── lib/
│   │   ├── auth-context.tsx # Auth provider
│   │   └── quiz.ts          # Quiz helper functions
│   ├── integrations/
│   │   └── supabase/        # Supabase client setup
│   └── styles.css           # Global styles
├── supabase/
│   └── migrations/          # Database schema
├── public/                  # Static assets
├── .env.local.example       # Environment template
└── README.md               # This file
```

---

## 🗄️ Database Schema

### Tables
- **profiles**: User profile information
- **exams**: Quiz/exam metadata
- **questions**: Exam questions
- **options**: Multiple choice options
- **exam_sessions**: User quiz attempts
- **user_answers**: Individual question responses

### Security
- Row Level Security (RLS) enabled on all tables
- Users can only access their own sessions and answers
- Public read access for exams, questions, and options
- Auto-profile creation on signup

See `supabase/migrations/00_complete_schema.sql` for complete schema.

---

## 🔑 Environment Variables

Required variables (see `.env.local.example`):

```bash
SUPABASE_URL=                      # Your Supabase project URL
VITE_SUPABASE_URL=                 # Same as above (client-side)
SUPABASE_PUBLISHABLE_KEY=          # Supabase anon key
VITE_SUPABASE_PUBLISHABLE_KEY=     # Same as above (client-side)
SUPABASE_SERVICE_ROLE_KEY=         # Supabase service role key
VITE_SUPABASE_PROJECT_ID=          # Your project ID
```

---

## 🚢 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Configuration
1. Add environment variables in Vercel dashboard
2. Configure auth redirect URLs in Supabase
3. Enable Google OAuth provider (if using)

**For detailed deployment instructions, see [VERCEL_SETUP.md](./VERCEL_SETUP.md)**

---

## 📖 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Get running in 5 minutes
- **[MIGRATION_COMPLETE.md](./MIGRATION_COMPLETE.md)** - Full migration details
- **[VERCEL_SETUP.md](./VERCEL_SETUP.md)** - Deployment guide

---

## 🧪 Available Scripts

```bash
# Development
npm run dev          # Start dev server (localhost:3000)

# Build
npm run build        # Production build
npm run build:dev    # Development build

# Production
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Lint code
npm run format       # Format with Prettier
```

---

## 🛠️ Development

### Adding New Exams

Run SQL in Supabase:
```sql
INSERT INTO exams (title, subject, year, description)
VALUES ('My Exam', 'Computer Science', 2024, 'Test exam');
```

### Adding Questions

```sql
INSERT INTO questions (exam_id, text, explanation, order_index)
VALUES ('exam-uuid', 'Question text?', 'Explanation', 1);

INSERT INTO options (question_id, text, is_correct, order_index)
VALUES 
  ('question-uuid', 'Option A', false, 1),
  ('question-uuid', 'Option B', true, 2);
```

### Testing RLS Policies

```sql
-- Test as authenticated user
SELECT * FROM exam_sessions;  -- Should only show your sessions

-- Test as anon
SELECT * FROM exams;  -- Should show all exams
```

---

## 🤝 Contributing

This project was migrated from Lovable Cloud to self-hosted infrastructure (Supabase + Vercel).

### Making Changes
1. Create a new branch
2. Make your changes
3. Test locally
4. Deploy to Vercel preview
5. Create pull request

---

## 📝 License

This project is for educational purposes.

---

## 🙏 Acknowledgments

- Originally built with [Lovable](https://lovable.dev)
- Migrated to self-hosted infrastructure
- UI components from [Radix UI](https://radix-ui.com)
- Styling with [Tailwind CSS](https://tailwindcss.com)
- Framework by [TanStack](https://tanstack.com)

---

## 📧 Support

- **Issues**: Check [MIGRATION_COMPLETE.md](./MIGRATION_COMPLETE.md) troubleshooting section
- **Questions**: See documentation files in project root
- **Supabase**: https://supabase.com/docs
- **TanStack Start**: https://tanstack.com/start/latest

---

**Built with ❤️ using TanStack Start, Supabase, and Vercel**
