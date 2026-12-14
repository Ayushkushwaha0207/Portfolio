# Ayush Kushwaha — Full-Stack Developer Portfolio

Monorepo containing the React + Vite frontend (`/client`) and Node.js + Express + PostgreSQL + Prisma ORM backend (`/server`).

## 1. Running Locally

### Backend (`/server`)

```bash
cd server
npm install
cp .env.example .env
```

Add your PostgreSQL connection string to `server/.env` (or leave it unconfigured during initial UI testing—the backend automatically serves built-in fallback data until connected):

```bash
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Express API runs at `http://localhost:5000`.

### Frontend (`/client`)

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Vite runs at `http://localhost:5173` and automatically proxies `/api/*` requests to `http://localhost:5000`.

---

## 2. Adding Your Portrait & Resume

Place your real files in `client/public/`:

- `client/public/ayush.jpg` — Portrait photo used in the Hero frame and the front of the 3D Interactive Business Card (shows an `AK` monogram fallback until added).
- `client/public/resume.pdf` — Resume PDF served when clicking **Download Resume** in the Contact section (opens the interactive Resume Overview modal until added).

---

## 3. Adding Projects or Timeline Milestones

Once your PostgreSQL `DATABASE_URL` is configured in `server/.env`:

- **Option A — Visual Editor (Prisma Studio):**
  ```bash
  cd server
  npx prisma studio
  ```
  1. **Projects (Doors 01 & 03):** Open `Project`, add a new project linked to the `SkillDoor` (`frontend-engineering` or `backend-and-apis`), set `isPlaceholder: false`, and optionally remove/hide the `"Coming Soon"` placeholder row.
  2. **My Story Milestones:** Open `TimelineEntry` and add internships or milestones with `yearStart`, `yearEnd`, `dateRange`, `role`, `organization`, `location`, `highlights`, and `order`. The odometer (`01 / 02`, `02 / 02`, etc.) updates automatically.

- **Option B — Seed File (`server/prisma/seed.js` & `server/src/data/portfolioData.js`):**
  Update `skillDoorsData`, `projectsData`, or `timelineEntriesData` in `server/src/data/portfolioData.js`, then run:
  ```bash
  cd server
  npm run db:seed
  ```

---

## 4. Free Production Deployment (Neon + Render + Vercel)

### Step A: PostgreSQL on Neon
1. Create a free project at [neon.tech](https://neon.tech) and copy the connection string (`postgresql://...?sslmode=require`).
2. Locally inside `server/.env`, set `DATABASE_URL` to your Neon URL and push/seed the schema:
   ```bash
   cd server
   npm run db:push
   npm run db:seed
   ```

### Step B: Express API on Render
1. Create a new **Web Service** on [render.com](https://render.com) connected to your repository.
2. Set **Root Directory** to `server`.
3. Set **Build Command** to `npm install && npm run build` (`prisma generate`).
4. Set **Start Command** to `npm start` (`node src/index.js`).
5. Add Environment Variables:
   - `DATABASE_URL`: your Neon PostgreSQL URL
   - `CLIENT_URL`: `http://localhost:5173,https://your-vercel-domain.vercel.app` (supports comma-separated origins)
   - `PORT`: `5000` (or let Render inject `PORT` automatically)

### Step C: React Frontend on Vercel
1. Import the repository on [vercel.com](https://vercel.com) and set **Root Directory** to `client`.
2. Vercel auto-detects **Vite** (`npm run build`, output directory `dist`) and uses `client/vercel.json` for SPA rewrites.
3. Add Environment Variable:
   - `VITE_API_URL`: `https://your-render-api.onrender.com`
4. Deploy, then update `CLIENT_URL` in Render to include your live Vercel URL (`https://...vercel.app`).

---

## API Endpoints

- `GET /api/health` — Server and PostgreSQL connection status
- `GET /api/portfolio` — Ordered skill doors (with nested projects) and timeline entries
- `GET /api/projects` — All projects, or filtered via `?door=<slug>`
- `POST /api/contact` — Validates and stores contact inquiries (`name`, `email`, `companyOrRole`, `inquiryType`, `message`)
