
# SaaSPro

A full-stack SaaS landing page and dashboard built with React, Tailwind CSS, Framer Motion, and Node.js/Express with SQLite.

## Features

- **Landing Page** — Hero, Features, How It Works, Stats, Pricing, Testimonials, FAQ, CTA sections
- **User Authentication** — Register, login/logout with JWT
- **Dashboard** — Analytics overview with stats, activity feed, account summary
- **Profile Management** — Update name, change password
- **Subscription Management** — View current plan, upgrade/downgrade between Free/Starter/Professional/Enterprise
- **Team Management** — View team members, invite new members
- **Contact Form** — Submit inquiries via the API
- **Animations** — Framer Motion scroll-triggered animations throughout
- **Fully Responsive** — Mobile, tablet, desktop
- **SQLite Database** — Zero-config, file-based, no external database server needed

## Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | UI library |
| Vite 8 | Build tool & dev server |
| Tailwind CSS v4 | Utility-first CSS |
| Framer Motion | Animations |
| React Router DOM | Client-side routing |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express | HTTP framework |
| sql.js | SQLite (WebAssembly, no native deps) |
| jsonwebtoken | JWT authentication |
| bcryptjs | Password hashing |
| express-validator | Request validation |

## Project Structure

```
saas/
├── frontend/                  # React application
│   ├── public/
│   │   └── _redirects         # Netlify SPA redirects
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── layout/        # DashboardLayout (sidebar + header)
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── HowItWorks.jsx
│   │   │   ├── Stats.jsx
│   │   │   ├── Pricing.jsx
│   │   │   ├── Testimonials.jsx
│   │   │   ├── FAQ.jsx
│   │   │   ├── CTA.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── AuthModal.jsx   # Sign in / Sign up modal
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Landing page
│   │   │   ├── Dashboard.jsx      # Analytics overview
│   │   │   ├── Profile.jsx        # Profile settings
│   │   │   ├── SubscriptionPage.jsx # Plan management
│   │   │   └── Team.jsx           # Team members
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Auth state (user, token)
│   │   ├── services/
│   │   │   └── api.js            # API client (fetch-based)
│   │   ├── App.jsx               # Router setup
│   │   ├── main.jsx              # Entry point
│   │   └── index.css             # Tailwind import
│   ├── index.html
│   ├── vite.config.js
│   ├── netlify.toml
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/                   # Express API
│   ├── config/
│   │   └── db.js              # SQLite initialization
│   ├── controllers/
│   │   ├── authController.js      # Register, login, profile, password
│   │   ├── subscriptionController.js # Subscribe, plans
│   │   ├── contactController.js   # Contact form
│   │   └── teamController.js      # Team members, invite
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   └── errorHandler.js      # Global error handler
│   ├── validators/
│   │   ├── auth.js
│   │   └── contact.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── subscription.js
│   │   ├── contact.js
│   │   └── team.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### 1. Clone & Install

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 2. Environment Variables

**Backend** (`backend/.env`):
```
PORT=5000
JWT_SECRET=your_random_secret_key_here
JWT_EXPIRES_IN=7d
```

**Frontend** (`frontend/.env`):
```
VITE_API_URL=
```
Leave empty for development (Vite proxies `/api` to `localhost:5000`).  
Set to your deployed backend URL for production.

### 3. Run Locally

Open two terminals:

```bash
# Terminal 1 — Backend API
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

Frontend: `http://localhost:3000`  
Backend API: `http://localhost:5000`

### 4. Build for Production

```bash
cd frontend
npm run build
```
## API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | No | Health check |
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Sign in, returns JWT |
| GET | `/api/auth/profile` | Yes | Get profile |
| PUT | `/api/auth/profile` | Yes | Update name |
| PUT | `/api/auth/password` | Yes | Change password |
| POST | `/api/subscriptions` | No | Subscribe (email + plan) |
| GET | `/api/subscriptions` | Yes | All subscriptions |
| GET | `/api/subscriptions/:email` | Yes | Get subscription |
| PUT | `/api/subscriptions/:email` | Yes | Change plan |
| POST | `/api/contacts` | No | Submit contact form |
| GET | `/api/contacts` | Yes | All contacts |
| GET | `/api/team` | Yes | Team members |
| POST | `/api/team/invite` | Yes | Invite member |

---

&copy; Mahreen.2026. All rights reserved.
