# Project Requirements

## Tech Stack

### Frontend
- React.js
- React Router (for routing & protected routes)
- Bootstrap (or React-Bootstrap) for responsive design

### Backend
- Node.js
- Express
- MongoDB (via Mongoose or similar)
- JWT for authentication

---

## Functional Requirements

### 1. Frontend (React)

#### 1.1 Responsive UI
- Use Bootstrap grid and components.
- Layout must adapt across desktop, tablet, and mobile.

#### 1.2 Authentication Forms
- **Register (Sign Up)** page
  - Fields: at minimum `name`, `email`, `password`, `confirmPassword`.
  - Client-side validation:
    - Required fields
    - Valid email format
    - Minimum password length (e.g. 6–8 chars)
    - Matching passwords
- **Login** page
  - Fields: `email`, `password`.
  - Client-side validation for required fields and valid email.

#### 1.3 Protected Routes
- Public routes:
  - `/login`
  - `/register`
- Protected routes (login required):
  - `/dashboard`
  - `/profile`
  - `/entity` (e.g. `/tasks`, `/notes`, or `/posts`)
- Implement a `ProtectedRoute` (or equivalent) that:
  - Checks auth (e.g., presence/validity of JWT in client state/localStorage/cookie).
  - Redirects to `/login` if user is not authenticated.

#### 1.4 Dashboard Features
- **User Profile**
  - Display authenticated user’s profile data fetched from backend (`GET /profile`).
  - Ability to update profile via form (`PUT /profile`).

- **CRUD on Sample Entity**
  - Choose an entity: `Task`, `Note`, or `Post`.
  - UI to:
    - Create new item.
    - List all items belonging to current user.
    - Edit an existing item.
    - Delete an item.
  - Use appropriate feedback for loading, success, and error states.

- **Search & Filter**
  - Allow searching/filtering items in the dashboard.
  - Can be:
    - Client-side filtering on loaded list; or
    - Server-side using query params (e.g. `GET /tasks?search=...`).

- **Logout Flow**
  - Logout action to:
    - Clear stored JWT / auth state.
    - Redirect user to `/login`.

---

### 2. Backend (Node.js/Express)

#### 2.1 Auth APIs (JWT)

- `POST /api/auth/register`
  - Accepts `name`, `email`, `password`.
  - Validates input.
  - Hashes password using `bcrypt` (or similar).
  - Creates new user in MongoDB.
  - Returns success response (optionally auto-login with JWT).

- `POST /api/auth/login`
  - Accepts `email`, `password`.
  - Validates input.
  - Verifies email exists and password matches hashed password.
  - Returns signed JWT with user ID (and optional claims).

#### 2.2 Profile APIs (Protected)

- `GET /api/profile`
  - Requires valid JWT.
  - Returns user’s profile (excluding password hash).

- `PUT /api/profile`
  - Requires valid JWT.
  - Allows updating certain fields (e.g., `name`, maybe `avatar`).
  - Validates input and saves to DB.

#### 2.3 Entity CRUD APIs (Protected)

For example, **Tasks**:

- `GET /api/tasks`
  - Requires JWT.
  - Returns tasks belonging to authenticated user.
  - Supports optional search/filter via query parameters.

- `POST /api/tasks`
  - Requires JWT.
  - Creates a task belonging to authenticated user.

- `GET /api/tasks/:id`
  - Requires JWT.
  - Returns single task if it belongs to the user.

- `PUT /api/tasks/:id`
  - Requires JWT.
  - Updates task if it belongs to the user.

- `DELETE /api/tasks/:id`
  - Requires JWT.
  - Deletes task if it belongs to the user.

#### 2.4 Database (MongoDB)

- **User Model**
  - Fields: `name`, `email` (unique), `passwordHash`, timestamps.
- **Entity Model** (Task/Note/Post)
  - Fields: `title`, `description`, `owner` (ref User), status fields as needed, timestamps.

---

## Security & Validation Requirements

- **Password Hashing**
  - Use `bcrypt` (or equivalent).
  - Do not store plain-text passwords.

- **JWT Authentication Middleware**
  - Middleware to:
    - Parse JWT from `Authorization: Bearer <token>` header (or cookie).
    - Verify token using secret.
    - Attach user info to `req.user`.
  - Protect profile and CRUD routes with this middleware.

- **Error Handling & Validation**
  - Server-side validation for all input (auth, profile, CRUD).
  - Central error handler:
    - Returns consistent error JSON with appropriate HTTP status codes.
  - Avoid leaking internal error details in responses.

- **Code Structure / Scalability**
  - Separate layers:
    - `routes/`
    - `controllers/`
    - `models/`
    - `middleware/`
    - `config/`
  - Use environment variables for:
    - `MONGODB_URI`
    - `JWT_SECRET`
    - `PORT`
    - Allowed CORS origin(s).

---

## Deliverables

1. **Frontend (React)**
   - Responsive UI with Bootstrap.
   - Auth pages (register/login).
   - Protected dashboard with:
     - Profile display & update.
     - CRUD UI for entity.
     - Search/filter.
     - Logout.

2. **Backend (Node/Express)**
   - Auth, profile, and entity CRUD APIs.
   - MongoDB integration and models.
   - JWT auth middleware.
   - Password hashing, validation, and error handling.

3. **Postman Collection or API Docs**
   - Include all main endpoints:
     - `/api/auth/register`
     - `/api/auth/login`
     - `/api/profile` (GET/PUT)
     - `/api/<entity>` CRUD
   - Document required headers and example bodies.

4. **README Note on Production Scaling**
   - Brief section describing:
     - How frontend and backend would be deployed (e.g. separate services, reverse proxy, environment-based API URLs).
     - Token storage choice (e.g. HTTP-only cookies vs localStorage).
     - Scaling backend instances, DB considerations, and CORS/config handling between environments.
