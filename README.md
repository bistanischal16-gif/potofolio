# Nischal Bist — Personal Developer Portfolio

A modern, full-stack developer portfolio built with React, TypeScript, Tailwind CSS, Framer Motion, and Firebase. Features a public portfolio site with animated sections, blog, project showcase, and a secure admin dashboard for content management.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Backend / DB | Firebase (Auth, Firestore, Storage) |
| Routing | React Router v6 |
| Deployment | Vercel |

## Features

### Public Portfolio
- **Home** — Animated hero, typing title, scroll indicator, social links
- **About** — Biography, interests, development journey, education
- **Skills** — Categorised skill cards with icons (Frontend, Programming, Tools)
- **Projects** — Filterable project grid with detail pages (GitHub + live demo links)
- **Blog** — Markdown-based articles, categories, search, reading time
- **Contact** — Validated form that saves messages to Firestore
- Dark mode default + optional light mode toggle
- Smooth page transitions, scroll-triggered reveals, responsive design
- SEO metadata, Open Graph tags, sitemap, robots.txt

### Admin Dashboard (`/admin`)
- **Overview** — Stats cards (published/draft blogs, projects, messages)
- **Blog Management** — Create, edit, publish/unpublish, delete articles
- **Project Management** — Add/edit/delete projects, upload images, set featured
- **Skills Management** — Add/edit/delete skill categories and items
- **Profile Settings** — Edit name, bio, title, social links, CV upload
- **Contact Messages** — View and manage form submissions
- **Website Settings** — Toggle blog section, light mode, update site title
- **Firestore Seed** — One-click initialise default data for new Firebase projects
- Secure admin-only access via Firebase Authentication

## Getting Started

### Prerequisites
- Node.js ≥ 18
- A Firebase project with Authentication, Firestore, and Storage enabled

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd potofolio
npm install
```

### 2. Configure Firebase

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use an existing one)
3. Enable **Authentication** → Email/Password sign-in method
4. Enable **Cloud Firestore** in production mode
5. Enable **Storage**
6. Go to Project Settings → General → Your Apps → Web App
7. Copy the Firebase config values

Create a `.env` file in the project root (see `.env.example`):

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 3. Set Up Admin Account

1. In Firebase Console → Authentication, create a user with email/password
2. In Firestore, create a document at `users/{uid}` with the field:
   ```json
   { "role": "admin" }
   ```
   where `{uid}` is the user's UID from the Authentication tab

### 4. Deploy Firestore Security Rules

Copy `firestore.rules` to your Firebase project:

```bash
firebase deploy --only firestore:rules
```

Or paste the contents into Firebase Console → Firestore → Rules.

### 5. Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### 6. Build for Production

```bash
npm run build
```

Output is in `dist/`.

## Deployment (Vercel)

1. Push the repo to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Set the **Framework Preset** to `Vite`
4. Add all `VITE_FIREBASE_*` environment variables in Vercel dashboard
5. Deploy

The included `vercel.json` handles SPA routing and asset caching.

## Project Structure

```
src/
├── App.tsx                    # Root component with routing
├── main.tsx                   # Entry point
├── index.css                  # Global styles + Tailwind
├── vite-env.d.ts              # Vite type declarations
├── components/
│   ├── admin/                 # Admin-specific components
│   ├── common/                # Shared UI (BootLoader, ScrollProgress, etc.)
│   ├── layout/                # AdminLayout, Navbar, Footer, Sidebar
│   └── portfolio/             # Public page sections (Hero, About, Skills, etc.)
├── config/
│   └── defaultData.ts         # Default seed data
├── context/
│   ├── AuthContext.tsx         # Firebase auth state
│   ├── SiteDataContext.tsx     # Shared site data (profile, settings)
│   └── ThemeContext.tsx        # Dark/light theme
├── firebase/
│   └── firebase.ts            # Firebase initialisation
├── pages/
│   ├── admin/                 # Admin dashboard pages
│   ├── HomePage.tsx
│   ├── AboutPage.tsx
│   ├── ProjectsPage.tsx
│   ├── BlogListPage.tsx
│   └── ...
├── services/                  # Firestore CRUD, auth, storage helpers
├── types/                     # TypeScript interfaces
└── utils/                     # Date formatting, slugify, validators
```

## Firestore Security Rules

The included `firestore.rules` enforce:
- **Public read** for published blogs, all projects, and site settings
- **Public create** for contact form submissions
- **Admin-only write** for all collections (verified via custom claim or `users/{uid}.role`)

## License

MIT
