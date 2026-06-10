# 🚀 Full-Stack Portfolio Website

A complete, production-ready personal portfolio website built with the MERN stack — React.js frontend, Node.js/Express backend, MongoDB database, and a secure admin CMS.

---

## ✨ Features

| Area | Details |
|------|---------|
| **Pages** | Home, About, Skills, Projects, Certifications, Achievements, Resume, Contact |
| **Admin CMS** | JWT-authenticated dashboard to manage all content |
| **API** | Full RESTful API with protected admin routes |
| **Database** | MongoDB + Mongoose with seeder script |
| **Auth** | JWT + bcrypt, protected routes |
| **Theme** | Dark / Light mode with CSS custom properties |
| **Design** | Particle hero, animated typing, glassmorphism cards |
| **Responsive** | Mobile-first, works on all screen sizes |

---

## 🗂 Project Structure

```
portfolio/
├── backend/                    # Node.js + Express API
│   ├── config/db.js            # MongoDB connection
│   ├── controllers/            # Route handler logic
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   ├── skillController.js
│   │   ├── certificationController.js
│   │   ├── messageController.js
│   │   └── achievementController.js
│   ├── middleware/authMiddleware.js  # JWT verification
│   ├── models/                 # Mongoose schemas
│   │   ├── Project.js
│   │   ├── Skill.js
│   │   ├── Certification.js
│   │   ├── Message.js
│   │   └── Achievement.js
│   ├── routes/                 # Express route definitions
│   ├── seed.js                 # Sample data seeder
│   ├── server.js               # Entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/                   # React.js SPA
    ├── public/index.html
    ├── src/
    │   ├── components/         # Navbar, Footer, PageLoader, etc.
    │   ├── context/            # ThemeContext (dark/light mode)
    │   ├── pages/              # All 8 public pages
    │   │   └── admin/          # AdminLogin, AdminDashboard
    │   ├── utils/api.js        # Axios instance + API helpers
    │   ├── App.jsx             # Router + lazy loading
    │   ├── index.css           # Global styles & design tokens
    │   └── index.js
    ├── .env.example
    └── package.json
```

---

## 🔌 API Reference

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/api/auth/login` | Public | Admin login, returns JWT |
| `GET`  | `/api/auth/verify` | Admin | Verify token validity |

### Projects
| Method | Endpoint | Access |
|--------|----------|--------|
| `GET`    | `/api/projects` | Public |
| `GET`    | `/api/projects/:id` | Public |
| `POST`   | `/api/projects` | Admin |
| `PUT`    | `/api/projects/:id` | Admin |
| `DELETE` | `/api/projects/:id` | Admin |

### Skills / Certifications / Achievements
Same pattern: `GET` public, `POST / PUT / DELETE` admin-only.

### Messages
| Method | Endpoint | Access |
|--------|----------|--------|
| `POST`   | `/api/messages` | Public (contact form) |
| `GET`    | `/api/messages` | Admin |
| `PATCH`  | `/api/messages/:id/read` | Admin |
| `DELETE` | `/api/messages/:id` | Admin |

---

## ⚙️ Local Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas free tier)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

### 2. Backend setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env — set MONGODB_URI, JWT_SECRET, ADMIN_USERNAME, ADMIN_PASSWORD

# Start development server
npm run dev
```

### 3. Seed the database (optional but recommended)

```bash
# In the backend directory:
node seed.js
```

This inserts sample projects, skills, certifications, and achievements.

### 4. Frontend setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env — set REACT_APP_API_URL=http://localhost:5000/api

# Start development server
npm start
```

### 5. Open in browser

- **Portfolio:** http://localhost:3000
- **Admin Login:** http://localhost:3000/admin/login
- **API Health:** http://localhost:5000/api/health

**Default admin credentials (dev only):**
- Username: `admin`
- Password: `admin123`

---

## 🔐 Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=24h
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
CLIENT_URL=http://localhost:3000
```

> **Production:** Replace `ADMIN_PASSWORD` with `ADMIN_PASSWORD_HASH` using bcrypt:
> ```bash
> node -e "require('bcryptjs').hash('YourStrongPassword',12).then(console.log)"
> ```

### Frontend (`frontend/.env`)

```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🚀 Deployment

### Backend → Render (Free)

1. Push your code to GitHub
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your GitHub repo → select the `backend/` folder
4. Set **Build Command:** `npm install`
5. Set **Start Command:** `npm start`
6. Add all environment variables from `backend/.env`
7. Set `NODE_ENV=production` and `CLIENT_URL=https://your-frontend.vercel.app`

### Frontend → Vercel (Free)

1. Go to [vercel.com](https://vercel.com) → **New Project**
2. Import GitHub repo → set **Root Directory** to `frontend`
3. Framework: **Create React App**
4. Add environment variable: `REACT_APP_API_URL=https://your-backend.onrender.com/api`
5. Deploy

### MongoDB → Atlas (Free Tier)

1. Create a free cluster at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a database user
3. Allow access from `0.0.0.0/0` (or specific IPs)
4. Copy the connection string into `MONGODB_URI`

---

## 🎨 Customisation

### Update your personal info

| File | What to change |
|------|---------------|
| `frontend/src/pages/Home.jsx` | Name, designation, social links |
| `frontend/src/pages/About.jsx` | Biography, education, interests |
| `frontend/src/pages/Resume.jsx` | All resume data in `RESUME_DATA` object |
| `frontend/src/components/Footer.jsx` | Social links, email, location |
| `frontend/src/components/Navbar.jsx` | Brand name |
| `backend/seed.js` | Sample projects, skills, certifications |

### Replace placeholder resume PDF

Place your `resume.pdf` in `frontend/public/resume.pdf`.

### Change the colour scheme

Edit CSS custom properties in `frontend/src/index.css` under `:root`:

```css
:root {
  --accent-cyan:  #00D4FF;   /* primary accent — change to your brand colour */
  --accent-amber: #FFB347;   /* secondary accent */
  --bg-primary:   #0A0F1E;   /* page background */
}
```

---

## 🛡 Security Notes

- JWT tokens are stored in `localStorage` (acceptable for a personal portfolio)
- All admin API routes require a valid JWT (`Authorization: Bearer <token>`)
- Input validated by Mongoose schema validators on the backend
- CORS configured to allow only the specified `CLIENT_URL`
- Passwords hashed with bcrypt (salt rounds: 12) in production

---

## 📦 Tech Stack

**Frontend:** React 18, React Router 6, Axios, React Toastify, React Type Animation, React Icons, Framer Motion

**Backend:** Node.js, Express 4, Mongoose 8, JWT, bcryptjs, CORS, dotenv, express-validator

**Database:** MongoDB (Atlas or local)

**Deployment:** Vercel (frontend) + Render (backend) + MongoDB Atlas

---

## 📄 License

MIT — free to use for personal portfolios. Please swap out the placeholder content with your own information before deploying.
# portfolio
