# Full Stack Auth App (React + Node.js + MongoDB)

Simple full-stack authentication application with registration, login, protected profile page, and logout functionality.

---

## 🚀 Tech Stack

**Frontend**

- React (Vite)
- Redux Toolkit
- React Router

**Backend**

- Node.js
- Express
- MongoDB (local)
- Mongoose
- JWT (authentication)

---

## 📂 Project Structure

```
project-root/
├── frontend/        # React app
└── backend-auth/    # Express API
```

---

## ⚙️ Features

- User registration
- User login
- JWT authentication
- Protected routes (Profile page)
- Logout (token removal from localStorage)
- Basic error handling
- Persistent auth state

---

## 🔧 Installation

### 1. Clone repository

```
git clone <your-repo-url>
cd project-root
```

---

## 🗄️ Run MongoDB (local)

Make sure MongoDB is installed.

Start MongoDB server:

```
mongod
```

Default connection:

```
mongodb://127.0.0.1:27017/authDB
```

---

## 🔙 Backend Setup

```
cd backend-auth
npm install
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

## 🎨 Frontend Setup

```
cd frontend
npm install
npm run dev
```

App runs on:

```
http://localhost:5173
```

---

## 🔗 API Endpoints

### Register

```
POST /api/auth/register
```

Body:

```
{
  "email": "test@test.com",
  "password": "123456"
}
```

---

### Login

```
POST /api/auth/login
```

Body:

```
{
  "email": "test@test.com",
  "password": "123456"
}
```

---

## 🔐 Authentication Flow

1. User registers or logs in
2. Backend returns JWT token
3. Token is stored in `localStorage`
4. User is redirected to `/profile`
5. Protected route checks authentication state
6. Logout removes token and redirects to `/login`

---

## 🧪 How to Test

1. Open app in browser
2. Register a new user
3. Login with credentials
4. Access Profile page
5. Click **Logout**
6. Verify redirect to Login page

---

## ⚠️ Notes

- JWT secret is hardcoded for development
- No password reset or email verification
- MongoDB must be running locally
- Backend must be running before frontend requests

---

## 📈 Possible Improvements

- Move secrets to `.env`
- Add `/api/auth/me` endpoint
- Persist user after page reload
- Add refresh tokens
- Better UI/UX
- Form validation
- API service layer (frontend)

---
