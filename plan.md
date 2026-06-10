# 📋 Role-Based Note Sharing App — 3-Day Team Plan

> **Stack:** MongoDB · Express.js · React · Node.js  
> **Team Size:** 4 members  
> **Focus:** JWT Authentication + Role-Based Access Control (RBAC)  
> **Duration:** 3 Days

---

## 👥 Member Responsibilities

| Member | Area | Core Ownership |
|--------|------|----------------|
| **M1** | Backend — Auth | Register, Login, JWT issue, `authMiddleware.js` |
| **M2** | Backend — RBAC + Notes | Role middleware, all Note CRUD routes |
| **M3** | Frontend — Auth | Login/Register pages, JWT storage, Protected routes |
| **M4** | Frontend — Notes UI | Notes list, create/edit forms, role-based rendering |

---

## 🗂️ Folder Structure

```
/server
  /models
    User.js          ← M1
    Note.js          ← M2
  /routes
    auth.js          ← M1
    notes.js         ← M2
  /middleware
    authMiddleware.js   ← M1
    rbacMiddleware.js   ← M2
  /controllers
    authController.js   ← M1
    notesController.js  ← M2
  server.js
  .env

/client  (Vite React — M3 sets up)
  /src
    /pages
      Login.jsx        ← M3
      Register.jsx     ← M3
      Notes.jsx        ← M4
      EditNote.jsx     ← M4
    /components
      ProtectedRoute.jsx  ← M3
      NoteCard.jsx        ← M4
    /api
      axios.js         ← M3 (shared instance with Bearer token)
    App.jsx
    main.jsx
```

---

## 📅 Day 1 — Backend Build (M1 + M2 in parallel)

### M1 — Auth Service

**Morning**
- [ ] Initialize Express project (`npm init`, install `express`, `mongoose`, `dotenv`, `bcryptjs`, `jsonwebtoken`, `cors`)
- [ ] Create folder structure, `server.js`, `.env`
- [ ] Connect to MongoDB (`mongoose.connect`)

**Afternoon**
- [ ] `User` model — fields: `name`, `email`, `password`, `role` (enum: `admin`, `editor`, `viewer`)
- [ ] `POST /api/auth/register` — hash password with bcrypt, save user
- [ ] `POST /api/auth/login` — verify password, issue JWT (include `id` + `role` in payload)
- [ ] `authMiddleware.js` — verify JWT from `Authorization` header, attach `req.user`

---

### M2 — RBAC + Notes API

> Pull M1's base setup first, then work in parallel

**Morning**
- [ ] `Note` model — fields: `title`, `content`, `createdBy` (ref: User), `createdAt`
- [ ] `rbacMiddleware.js` — `permit(...roles)` factory:
  ```js
  const permit = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user.role)) 
      return res.status(403).json({ message: "Forbidden" });
    next();
  };
  ```

**Afternoon**
- [ ] `GET /api/notes` — auth required, all roles
- [ ] `POST /api/notes` — auth required, `admin` + `editor` only
- [ ] `PUT /api/notes/:id` — auth required, `admin` + `editor` only
- [ ] `DELETE /api/notes/:id` — auth required, `admin` only
- [ ] Apply `authMiddleware` → `permit(...)` chain on all note routes

---

### ✅ End of Day 1 Sync (All 4 members)
- M1 + M2 merge and test all routes on **Postman / Thunder Client**
- Seed 3 test users: one per role
- Confirm JWT decode works, 403 fires on wrong role
- M3 pulls repo and sets up Vite React app

---

## 📅 Day 2 — Frontend Build (M3 + M4 in parallel)

### M3 — Auth Pages + Routing

**Morning**
- [ ] Vite React setup (`npm create vite@latest client -- --template react`)
- [ ] Install: `axios`, `react-router-dom`
- [ ] Configure React Router — routes: `/login`, `/register`, `/notes`
- [ ] `ProtectedRoute.jsx` — checks for token in localStorage, redirects to `/login` if missing

**Afternoon**
- [ ] `Login.jsx` — form with email + password, POST to `/api/auth/login`, store token + role in localStorage
- [ ] `Register.jsx` — form, POST to `/api/auth/register`
- [ ] `axios.js` — shared Axios instance with base URL + `Authorization: Bearer <token>` interceptor
- [ ] Share `axios.js` instance with M4

---

### M4 — Notes UI

> Wait for M3's `axios.js` before starting API calls

**Morning**
- [ ] `NoteCard.jsx` — displays title, content, edit/delete buttons (conditionally shown by role)
- [ ] `Notes.jsx` — fetch `GET /api/notes` on mount, render list of `NoteCard`

**Afternoon**
- [ ] Create note form — POST to `/api/notes`, refresh list on success
- [ ] Edit note form (`EditNote.jsx`) — pre-fill with existing data, PUT on submit
- [ ] Delete button — only visible if `role === 'admin'`, DELETE request on click
- [ ] Read role from localStorage token (decode JWT payload with `atob`)

---

### ✅ End of Day 2 Sync (All 4 members)
- M3 + M4 integrate — M4 switches to M3's axios instance
- Test login flow end-to-end: Login → token stored → notes fetched
- Fix any CORS issues (`cors()` middleware in Express)
- Each member logs in with a different role account and verifies UI behavior

---

## 📅 Day 3 — Integration, Testing & Polish

### Morning — Bug Fixing (All 4 together)
- [ ] Full end-to-end test with all 3 roles
- [ ] Verify 403 responses when viewer tries to create/delete
- [ ] Handle expired token — catch 401 in axios interceptor, redirect to login
- [ ] Validate all form inputs (empty fields, short passwords)
- [ ] Test edge cases: delete other user's note as editor (should fail)

### Afternoon — Polish
- [ ] Navbar — show logged-in user's name + role badge
- [ ] Logout button — clear localStorage, redirect to login
- [ ] Loading states on API calls
- [ ] Basic error messages on failed login/register
- [ ] Seed script — `seed.js` to auto-create 3 users (one per role) + 5 sample notes

---

## 🔑 Roles Summary

| Action | Admin | Editor | Viewer |
|--------|-------|--------|--------|
| View all notes | ✅ | ✅ | ✅ |
| Create note | ✅ | ✅ | ❌ |
| Edit note | ✅ | ✅ | ❌ |
| Delete note | ✅ | ❌ | ❌ |

---

## 🌐 API Reference

| Method | Endpoint | Auth | Roles |
|--------|----------|------|-------|
| POST | `/api/auth/register` | ❌ | — |
| POST | `/api/auth/login` | ❌ | — |
| GET | `/api/notes` | ✅ | all |
| POST | `/api/notes` | ✅ | admin, editor |
| PUT | `/api/notes/:id` | ✅ | admin, editor |
| DELETE | `/api/notes/:id` | ✅ | admin only |

---

## 📦 Dependencies

**Backend**
```
express · mongoose · dotenv · bcryptjs · jsonwebtoken · cors
```

**Frontend**
```
react · react-router-dom · axios
```

---

## 🧪 Test Users (seed.js)

| Name | Email | Password | Role |
|------|-------|----------|------|
| Alice Admin | alice@test.com | password123 | admin |
| Eddie Editor | eddie@test.com | password123 | editor |
| Victor Viewer | victor@test.com | password123 | viewer |

---

*Built by a team of 4 · MERN Stack · JWT + RBAC Practice Project*
