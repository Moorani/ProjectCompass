# 🧭 ProjectCompass

A web-based educational platform that helps CS students explore, filter, and
start software project ideas — with structured guidance, curated briefs, and
rule-based matching.

---

## Project Overview

Students in computer science and related fields often struggle to select
appropriate software project ideas due to unclear scope, skill mismatch,
and unstructured online resources. ProjectCompass solves this by offering:

- A curated library of 14 project ideas across 6 categories
- A 5-step guided quiz that matches projects to your skill, time, and goals
- Clear project briefs with scope boundaries, core features, and what to avoid
- An admin dashboard for managing project and category content

---

## Live Application

- **Frontend:** https://projectcompass.vercel.app
- **Backend API:** https://projectcompass-api.onrender.com

---

## Live Features 

### Student-Facing
- **Homepage** — Hero section, how-it-works steps, and a guided quiz CTA
- **Categories page** — Browse all 6 categories with live project counts and search
- **Category detail page** — View all projects within a category with difficulty filtering
- **Explore page** — Search and filter all projects by difficulty, category, and tech stack
- **Project detail page** — Full brief with breadcrumb navigation, tech stack chips,
  core features, what not to build, optional extensions, and a Narrow My Project CTA
- **Narrow My Project** — 5-step guided quiz with rule-based filtering, warnings, and a results page
- **Authentication** — Sign in with a provisioned admin account
- **Footer** — Consistent site-wide footer with navigation links and brand identity

### Admin-Facing
- **Dashboard overview** — Stats cards, category bar chart, difficulty breakdown, recent projects table
- **Manage projects** — View, search, filter, add, edit, and delete all projects
- **Manage categories** — View, add, edit, and delete all categories
- **Protected routes** — Catalog edits require a valid admin session

---

## Tech Stack

### Frontend
| Tool | Version | Purpose |
|------|---------|---------|
| React | 18 | UI framework |
| Vite | Latest | Build tool and dev server |
| React Router | v6 | Client-side routing |
| Axios | Latest | HTTP client for API calls |
| Google Fonts — Barlow + Inter | — | Typography |

### Backend
| Tool | Version | Purpose |
|------|---------|---------|
| Node.js | v18+ | Runtime |
| Express.js | Latest | Web framework |
| Prisma | v5 | ORM for database access |
| PostgreSQL | v14+ | Relational database |
| bcryptjs | Latest | Password hashing |
| jsonwebtoken | Latest | JWT authentication |
| dotenv | Latest | Environment variable management |
| cors | Latest | Cross-origin resource sharing |
| nodemon | Latest | Development auto-restart |

---

## Design System

### Typography
| Role | Font | Weights Used |
|------|------|-------------|
| Headings (`h1–h3`) | Barlow | 700, 800, 900 |
| Body / UI | Inter | 400, 500, 600, 700 |

Barlow at weight 800–900 with tight letter-spacing (`-0.02em`) gives headings
a clean, modern, editorial feel. Inter provides excellent legibility at all
body and UI sizes.

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `--floral-white` | `#fffcf2` | Page backgrounds |
| `--dust-grey` | `#ccc5b9` | Borders, dividers, muted elements |
| `--charcoal-brown` | `#403d39` | Body text, secondary UI |
| `--carbon-black` | `#252422` | Headings, dark surfaces |
| `--spicy-paprika` | `#eb5e28` | Primary accent, CTAs, active states |
| `--paprika-dark` | `#c94e1f` | Hover state for primary buttons |
| `--paprika-light` | `#fdf0eb` | Tinted backgrounds, eyebrow pills |
| `--success` | `#2d6a4f` | Beginner badge, success alerts |
| `--error` | `#a32d2d` | Advanced badge, error alerts |
| `--warning` | `#b5750a` | Warning alerts |

### Difficulty Badges
| Level | Background | Text |
|-------|-----------|------|
| Beginner | `#d6ede2` | `#2d7a52` |
| Intermediate | `#fef0d6` | `#9a6c1a` |
| Advanced | `#fde0dc` | `#b93a2a` |

### Design Patterns Used Across All Pages
- **Hero sections** — Warm directional gradient (`140deg, #edeae2 → #ddd8ce → #cec8be`) with bottom border separator
- **Eyebrow labels** — Pill-style uppercase labels in `spicy-paprika` with frosted white background
- **Card hover** — `translateY(-3px)` lift, `spicy-paprika` border, `::before` top accent strip
- **Search bar** — Full-width, leading search icon, unified box-shadow, focus highlights in `spicy-paprika`
- **Filter labels** — Uppercase, `0.72rem`, `letter-spacing: 0.1em`, `opacity: 0.65`
- **Results meta** — Uppercase small-caps count label above grids
- **Empty states** — Centred icon circle, bold heading, muted subtext
- **CTA boxes** — Dark gradient (`#2a2522 → #1a1614`) with `spicy-paprika` top accent strip
- **Footer** — Matches CTA box dark gradient, muted nav links, paprika CTA button, difficulty badge row

---

## Setup Instructions

### Prerequisites

- Node.js v18 or higher
- PostgreSQL v14 or higher
- npm

---

### Step 1 — Clone the repository 

```bash
git clone https://github.com/Moorani/ProjectCompass.git
cd ProjectCompass
``` 

---

### Step 2 — Set up the backend

Install backend dependencies:

```bash
npm install
```

Create a `.env` file in the root directory:

```dotenv
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/projectcompass"
PORT=3000
JWT_SECRET=YOUR_RANDOM_64_HEX_CHARACTER_SECRET
```

Replace `YOUR_PASSWORD` with your PostgreSQL password and generate the JWT secret with `openssl rand -hex 32`.

---

### Step 3 — Set up the database

Open pgAdmin or psql and create the database:

```sql
CREATE DATABASE projectcompass;
```

Run Prisma migrations to create the tables:

```bash
npx prisma migrate dev
```

Generate the Prisma client:

```bash
npx prisma generate
```

---

### Step 4 — Seed the database

```bash
npm run seed
```

This creates:
- 6 categories
- 14 curated project ideas

---

### Step 5 — Start the backend server

```bash
npm run dev
```

Backend runs at: `http://localhost:3000`

---

### Step 6 — Set up the frontend

In a new terminal, navigate to the client folder:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:
VITE_API_URL=http://localhost:3000/api

---

### Step 7 — Start the frontend

```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

### Step 8 — Open the application

Open your browser and go to:
http://localhost:5173

Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in a private environment, then run `npm run admin:provision` from the repository root. Use a unique password of at least 15 characters and at most 72 UTF-8 bytes. Provisioning creates or resets that admin account and invalidates its existing sessions. Sign in at `/login` with the provisioned credentials.

## Review and deploy from your browser

### Review the frontend preview

1. Open the GitHub branch comparison to review the changes. [Compare with main](https://github.com/Moorani/ProjectCompass/compare/main...security-and-design)
2. In the Vercel project, open **Deployments**, choose the latest **Preview** for the review branch, and click **Visit**. Check that the homepage loads and that the **Admin** sign-in screen has no public registration option. [Vercel deployments](https://vercel.com/mooranis-projects/projectcompass/deployments)
3. The preview deploys the frontend. Testing admin sign-in and catalog edits there also requires an updated API, a database with the new migration, and a provisioned admin. For a staging preview, set the Vercel Preview variable `VITE_API_URL` to the staging API URL with `/api` at the end and allow that preview origin in the staging API's `CLIENT_URL`.

### Roll out the security update to production

The database migration preserves user accounts and catalog data and removes every existing admin role. The old public registration flow granted admin access, so restore privileges only for verified admins. Plan for a short API outage during the cutover.

1. In Render and Vercel, check which Git branch each production service deploys and whether a merge triggers deployment. Pause automatic production deploys where needed so you can control the order. Review existing accounts and catalog changes against trusted records.
2. Take the old API offline and back up production PostgreSQL. Use the updated Git revision in a trusted environment with access to the production database for the next two commands.
3. In Render, set `JWT_SECRET` to a fresh value generated with `openssl rand -hex 32` and set `CLIENT_URL` to `https://projectcompass.vercel.app`. If the service is behind a reverse proxy, configure `TRUST_PROXY_HOPS` using the verified number of trusted proxy hops. Login limits are per API process.
4. With the production `DATABASE_URL` set, run `npx prisma migrate deploy` from the repository root using the updated code.
5. Set `ADMIN_EMAIL` and a fresh `ADMIN_PASSWORD` privately in that environment and run `npm run admin:provision` from the repository root. Repeat for each verified admin. Use at least 15 characters and at most 72 UTF-8 bytes for each password. Remove the provisioning password from the environment afterward.
6. Bring up the updated Render API. Check that its root URL responds, then deploy the matching Vercel frontend. The Vercel production `VITE_API_URL` should be `https://projectcompass-api.onrender.com/api`.
7. In a private browser window, confirm public project browsing works and that **Admin** asks you to sign in. Sign in with your newly provisioned credentials and verify catalog access using a disposable test record.

If sign-in fails after deployment, check the Render logs and verify that provisioning used the same database as the live API. If the browser shows a network or CORS error, check `CLIENT_URL` on Render and `VITE_API_URL` on Vercel.

---

## Project Structure

```
ProjectCompass/
├── src/
│   ├── index.js                        Express server entry point
│   ├── prisma/
│   │   └── client.js                   Shared Prisma client instance
│   ├── routes/
│   │   ├── authRoutes.js               POST /api/auth/login
│   │   ├── projectRoutes.js            CRUD routes for /api/projects
│   │   └── categoryRoutes.js           CRUD routes for /api/categories
│   ├── services/
│   │   ├── authService.js              Registration and login logic
│   │   ├── projectService.js           Project business logic
│   │   └── categoryService.js          Category business logic
│   └── middleware/
│       └── authMiddleware.js           JWT verification middleware
├── prisma/
│   ├── schema.prisma                   Database schema
│   ├── seed.js                         Database seed script
│   └── migrations/                     Auto-generated migration files
├── client/
│   ├── src/
│   │   ├── App.jsx                     Route definitions and footer visibility logic
│   │   ├── main.jsx                    React entry point
│   │   ├── index.css                   Global styles, design tokens, Barlow + Inter fonts
│   │   ├── api/
│   │   │   └── api.js                  Axios instance and all API calls
│   │   ├── context/
│   │   │   └── AuthContext.jsx         Auth state and JWT management
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── Navbar.css
│   │   │   ├── Footer.jsx              Site-wide footer component
│   │   │   ├── Footer.css              Footer styles
│   │   │   ├── ProjectCard.jsx         Reusable project card with badges and tags
│   │   │   ├── ProjectCard.css
│   │   │   └── ProtectedRoute.jsx
│   │   └── pages/
│   │       ├── HomePage.jsx / .css
│   │       ├── CategoriesPage.jsx / .css
│   │       ├── CategoryDetailPage.jsx / .css
│   │       ├── ExplorePage.jsx / .css
│   │       ├── ProjectDetailPage.jsx / .css
│   │       ├── NarrowPage.jsx / .css
│   │       ├── LoginPage.jsx
│   │       ├── AuthPages.css
│   │       ├── NotFoundPage.jsx
│   │       └── admin/
│   │           ├── AdminLayout.jsx / .css
│   │           ├── AdminOverview.jsx / .css
│   │           ├── AdminProjects.jsx
│   │           ├── AdminCategories.jsx
│   │           ├── AdminTable.css
│   │           ├── ProjectFormModal.jsx
│   │           └── ProjectFormModal.css
│   ├── .env                            Frontend environment variables
│   └── package.json
├── .env                                Backend environment variables
├── .gitignore
├── package.json
└── README.md
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/auth/login | Login and receive JWT token | No |

### Projects
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | /api/projects | List all projects (supports filters) | No |
| GET | /api/projects/:id | Get single project with category | No |
| POST | /api/projects | Create new project | Admin |
| PUT | /api/projects/:id | Update existing project | Admin |
| DELETE | /api/projects/:id | Delete a project | Admin |

### Categories
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | /api/categories | List all categories with projects | No |
| GET | /api/categories/:id | Get single category with projects | No |
| POST | /api/categories | Create new category | Admin |
| PUT | /api/categories/:id | Update existing category | Admin |
| DELETE | /api/categories/:id | Delete a category | Admin |

### Query Parameters for GET /api/projects
| Parameter | Type | Description |
|-----------|------|-------------|
| difficulty | string | Filter by Beginner, Intermediate, or Advanced |
| categoryId | number | Filter by category ID |
| search | string | Search in title and description |

---

## Team Contributions

| Member | Role | Contributions |
|--------|------|---------------|
| Sudharth Moorani  | Full Stack Developer | Complete backend API, database schema, authentication system, all frontend pages and components, admin dashboard, UI design, deployment setup, and documentation |


## License

This project was built as a course-level web development milestone project.