# JobTrack

A job application tracker with a drag-and-drop pipeline, insights and an AI job description analyzer.

**Live demo:** https://job-tracker-beta-gray.vercel.app (click "Try the demo", no account needed)

## Features

- Kanban board and list view with search, filter and sort
- Drag and drop between stages, with undo for deletes
- Overview with upcoming interviews and follow-up reminders
- Insights: status breakdown, funnel and weekly activity
- AI analyzer: matched skills, missing skills and preparation tips (signed-in users)
- Private data for each user, with sign-in through Clerk
- Demo mode with sample data

## Tech stack

- **Frontend:** React 19, TypeScript, React Router, dnd-kit, Vite
- **Backend:** Vercel Functions, Zod
- **Database:** Neon PostgreSQL, Prisma
- **Auth:** Clerk
- **AI:** Google Gemini API

## Engineering decisions

- **Optimistic updates:** the screen changes immediately. Saves run one at a time in a queue, and a failed save is reported to the user.
- **Authorization:** the user ID comes from a verified token, never from the request body. Updates and deletes filter by record ID and user ID.
- **Validation:** Zod checks request data on the server, even though the forms validate too.
- **Safe AI integration:** the API key stays on the server, and the model's reply is validated before use.
- **Rate limiting:** each user has a daily analysis limit, counted with an atomic database increment.
- **Account deletion:** a signed Clerk webhook removes the deleted user's data.

## Run it locally

You need Node.js 22.12 or newer, a Clerk application, a Neon database and a Gemini API key.

1. Clone and install:

   ```bash
   git clone https://github.com/pranjal8/job-tracker.git
   cd job-tracker
   npm install
   ```

2. Create a `.env` file:

   ```
   VITE_CLERK_PUBLISHABLE_KEY=
   CLERK_SECRET_KEY=
   DATABASE_URL=
   DIRECT_URL=
   GEMINI_API_KEY=
   ```

   `DIRECT_URL` is optional. It is the non-pooled connection used for migrations.

3. Create the database tables: `npx prisma migrate deploy`
4. Start the app: `npm run dev`

The deployed app also needs `CLERK_WEBHOOK_SIGNING_SECRET` for the account deletion webhook.

## Possible improvements

- Record the date a job was applied for, separately from when it was added
- **Practice module** for interview preparation, so you can study and track applications in one place:
  - Multiple-choice (checkbox) questions
  - Theory questions
  - UI machine coding challenges
  - JavaScript coding problems
- Link the practice module to the AI analyzer, to suggest topics based on the skills a job needs
- Automated tests
- Record the date a job was applied for, separately from when it was added
- Keyboard drag and drop (the status dropdown works with a keyboard today)
