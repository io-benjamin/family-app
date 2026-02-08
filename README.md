# Family Circle 👨‍👩‍👧‍👦

**Bring your family closer with daily prompts.** One prompt a day. Share stories, photos, and laughter. Stay connected no matter the distance.

![Family Circle](https://img.shields.io/badge/Built%20with-Next.js%2014-black?style=flat-square&logo=next.js)
![Supabase](https://img.shields.io/badge/Backend-Supabase-3ECF8E?style=flat-square&logo=supabase)
![Tailwind CSS](https://img.shields.io/badge/Styled%20with-Tailwind%20CSS-38B2AC?style=flat-square&logo=tailwind-css)

## Features ✨

- **🔗 Easy Joining** - Share a link, no signup needed. Grandma-friendly!
- **💬 Daily Prompts** - Fun questions that spark conversations and memories
- **❤️ React & Comment** - Show love with emoji reactions and comments
- **🔥 Family Streaks** - Keep the connection alive day after day
- **📱 PWA Ready** - Install on your phone like a native app
- **🌙 Dark Mode** - Easy on the eyes, day or night

## Tech Stack 🛠️

- **Framework:** Next.js 14 (App Router)
- **Backend:** Supabase (PostgreSQL, Realtime, Storage)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Deployment:** Vercel

## Getting Started 🚀

### 1. Clone the repository

```bash
git clone https://github.com/io-benjamin/family-app.git
cd family-app
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the schema from `supabase/schema.sql`
3. Create a **Storage bucket** called `photos` (make it public)
4. Copy your project URL and anon key from **Settings > API**

### 3. Configure environment variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app!

## Deployment 🌐

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repo to [Vercel](https://vercel.com)
3. Add your environment variables in Vercel's dashboard
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/io-benjamin/family-app)

## Storage Setup 📦

For photo uploads to work:

1. Go to Supabase Dashboard > Storage
2. Create a new bucket called `photos`
3. Set it to **Public** bucket
4. Under Policies, add a policy:
   - Name: `Allow public uploads`
   - Allowed operation: `INSERT`
   - Policy: `true`

## Project Structure 📁

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── create/            # Create family page
│   ├── join/[code]/       # Join family page
│   └── [code]/            # Family dashboard
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── PromptCard.tsx
│   ├── ResponseForm.tsx
│   ├── ResponseCard.tsx
│   └── MembersList.tsx
├── lib/                   # Utilities and hooks
│   ├── supabase/         # Supabase clients
│   ├── hooks/            # Custom React hooks
│   ├── prompts.ts        # Prompt data
│   └── utils.ts          # Helper functions
└── types/                 # TypeScript types
```

## Environment Variables 🔐

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key |

## Contributing 🤝

This is a family project, but PRs are welcome! Feel free to:

- Report bugs
- Suggest new prompt ideas
- Improve the UI/UX
- Add new features

## License 📄

MIT © Family Circle

---

Made with ❤️ for families everywhere
