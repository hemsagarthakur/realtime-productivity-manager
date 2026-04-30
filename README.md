# Real-Time Productivity Management System (Mini SaaS)

Production-ready MERN mini SaaS with JWT auth, task CRUD, dynamic priority sorting, Socket.io realtime updates, and user-specific productivity insights.

## Folder Structure

```txt
backend/
  config/db.js
  controllers/authController.js
  controllers/insightController.js
  controllers/taskController.js
  middleware/authMiddleware.js
  middleware/errorMiddleware.js
  models/Task.js
  models/User.js
  routes/authRoutes.js
  routes/insightRoutes.js
  routes/taskRoutes.js
  services/analytics.js
  services/priority.js
  server.js
frontend/
  src/components/
  src/pages/
  src/redux/
  src/services/
```

## Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Required environment:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/productivity_mini_saas
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

## Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## API Routes

### Auth

`POST /api/auth/register`

```json
{
  "name": "Asha",
  "email": "asha@example.com",
  "password": "secret123"
}
```

Response:

```json
{
  "user": { "id": "66...", "name": "Asha", "email": "asha@example.com" },
  "token": "jwt.token.value"
}
```

`POST /api/auth/login`

```json
{
  "email": "asha@example.com",
  "password": "secret123"
}
```

### Tasks

All task routes require `Authorization: Bearer <token>`.

`POST /api/tasks`

```json
{
  "title": "Ship dashboard",
  "description": "Complete insight cards and task list",
  "category": "Engineering",
  "status": "In Progress",
  "deadline": "2026-05-02T12:00:00.000Z"
}
```

Response includes dynamic fields:

```json
{
  "_id": "66...",
  "userId": "66...",
  "title": "Ship dashboard",
  "description": "Complete insight cards and task list",
  "category": "Engineering",
  "status": "In Progress",
  "deadline": "2026-05-02T12:00:00.000Z",
  "createdAt": "2026-05-01T05:00:00.000Z",
  "updatedAt": "2026-05-01T05:00:00.000Z",
  "priorityScore": 217,
  "isOverdue": false
}
```

`GET /api/tasks` returns tasks sorted by priority.

`PUT /api/tasks/:id` accepts any of `title`, `description`, `category`, `status`, or `deadline`.

`DELETE /api/tasks/:id`

```json
{
  "id": "66...",
  "message": "Task deleted"
}
```

### Insights

`GET /api/insights`

```json
{
  "totalTasks": 8,
  "completedTasks": 3,
  "pendingTasks": 4,
  "completedToday": 2,
  "mostActiveCategory": "Engineering",
  "categoryDistribution": { "Engineering": 5, "Sales": 3 },
  "dailyActivityCount": 2
}
```

## Priority Algorithm

Priority is calculated dynamically in `backend/services/priority.js` and mirrored in the frontend for no-refresh resorting.

```txt
ageWeight = currentTime - createdAt
deadlineProximity = higher as deadline gets closer
overdue tasks = 10000+ score
completed tasks = lower priority
tie-breaker = earlier createdAt first
```

The score is not stored in MongoDB. It is computed when tasks are read or broadcast, and the frontend refreshes sorting every 30 seconds while connected.

## Socket.io Events

The client authenticates with the JWT through `socket.handshake.auth.token`.

Server emits:

```txt
task:created
task:updated
task:deleted
insights:updated
```

Each user joins `user:<userId>`, so all active sessions for that authenticated user receive updates instantly without exposing private tasks to other accounts.

## Security

- Passwords hashed with bcrypt.
- JWT auth for protected routes.
- Protected task and insight queries are scoped by `req.user._id`.
- Socket.io connections require a valid JWT.

## Build

```bash
cd frontend
npm run build
```
