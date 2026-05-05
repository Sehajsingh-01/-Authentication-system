# AuthFlow — MERN Authentication System

A clean, full-stack authentication system built with MongoDB, Express, React, and Node.js.
<br>
<img width="1919" height="871" alt="image" src="https://github.com/user-attachments/assets/13d913ff-cec6-4d26-a25d-efd2de6fa248" />
<br>
<img width="1918" height="884" alt="image" src="https://github.com/user-attachments/assets/b1375b9d-f39d-419a-abbd-51642884879b" />
<br>
<img width="1914" height="823" alt="image" src="https://github.com/user-attachments/assets/7c285e3f-7a56-4cc5-8df5-20b1567394dc" />

---

## Folder Structure

```
authflow/
├── server/                   # Node.js + Express backend
│   ├── index.js              # Server entry point
│   ├── package.json          # Backend dependencies
│   ├── .env.example          # Environment variable template
│   ├── models/
│   │   └── User.js           # Mongoose user schema
│   ├── routes/
│   │   └── auth.js           # Auth routes (register, login, profile)
│   └── middleware/
│       └── auth.js           # JWT verification middleware
│
├── src/                      # React frontend (Vite)
│   ├── App.tsx               # Root component with routing
│   ├── api/
│   │   └── auth.ts           # API calls (axios)
│   ├── context/
│   │   └── AuthContext.tsx   # Global auth state (React context)
│   ├── components/
│   │   ├── ProtectedRoute.tsx
│   │   ├── GuestRoute.tsx
│   │   ├── InputField.tsx
│   │   └── Spinner.tsx
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── SignupPage.tsx
│   │   ├── DashboardPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── utils/
│   │   └── validation.ts     # Form validation helpers
│   └── types/
│       └── index.ts          # TypeScript interfaces
│
├── index.html
└── package.json              # Frontend dependencies
```

---

## How to Run

### 1. Frontend (React — runs standalone with mock API)

```bash
# From project root
npm install
npm run dev
# Visit http://localhost:5173
```

The frontend uses a built-in mock API that simulates the backend using localStorage.
You can register, log in, and test the full flow without a real server.

---

### 2. Backend (Express + MongoDB)

```bash
cd server
npm install

# Create your .env file
cp .env.example .env
# Edit .env and set your MONGO_URI and JWT_SECRET

npm run dev     # development (with nodemon)
# or
npm start       # production
```

Make sure MongoDB is running locally or use a MongoDB Atlas connection string.

---

### 3. Connect Frontend to Real Backend

In `src/api/auth.ts`, the `BASE_URL` points to `/api/auth`.
Set up a Vite proxy in `vite.config.ts`:

```ts
server: {
  proxy: {
    '/api': 'http://localhost:5000'
  }
}
```

Then replace the mock functions with real `axios` calls:

```ts
export async function loginUser(payload) {
  const res = await api.post('/login', payload);
  return res.data;
}
```

---

## API Endpoints

| Method | Endpoint             | Auth Required | Description           |
|--------|----------------------|---------------|-----------------------|
| POST   | /api/auth/register   | No            | Create new account    |
| POST   | /api/auth/login      | No            | Login, get JWT token  |
| GET    | /api/auth/profile    | Yes (Bearer)  | Get logged-in user    |

---

## Features

- ✅ JWT authentication (stored in localStorage)
- ✅ Password hashing with bcrypt (12 salt rounds)
- ✅ Protected routes (React Router)
- ✅ Guest-only routes (redirect if already logged in)
- ✅ Form validation (email format, password strength)
- ✅ Password strength meter
- ✅ Loading states on all async actions
- ✅ Toast notifications (success + error)
- ✅ Logout functionality
- ✅ Auto-redirect on expired session
- ✅ Clean, responsive UI

---

## Tech Stack

**Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router v6, react-hot-toast, Lucide icons

**Backend:** Node.js, Express 4, MongoDB, Mongoose, bcryptjs, jsonwebtoken, express-validator
