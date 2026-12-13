# PostBoard – Content Management Dashboard

## Project Overview
**PostBoard** is a full-stack content management web application built with MongoDB Atlas, Express.js, React.js (Vite), Node.js, and Bootstrap 5. It allows creating authors and publishing posts stored with Mongoose `ObjectId` references (`ref`) and resolved via `.populate()`.

## Prerequisites
Before running this project, ensure you have the following installed:
- **Node.js** (v18+ recommended) and **npm**
- **Git**
- **MongoDB** (Local MongoDB Community Server or a free MongoDB Atlas cluster)

## Folder Structure
```text
PostBoard/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js            # MongoDB Atlas connection setup
│   │   ├── controllers/
│   │   │   ├── userController.js
│   │   │   └── postController.js
│   │   ├── dto/
│   │   │   ├── userDto.js       # Request/response data shaping for users
│   │   │   └── postDto.js       # Request/response data shaping for posts
│   │   ├── models/
│   │   │   ├── User.js          # User Mongoose schema
│   │   │   └── Post.js          # Post Mongoose schema with User ref
│   │   ├── routes/
│   │   │   ├── userRoutes.js
│   │   │   └── postRoutes.js
│   │   └── server.js            # Express app, middleware, and error handling
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx       # Top navigation bar
│   │   │   ├── UserForm.jsx     # User creation form (POST /users)
│   │   │   ├── PostForm.jsx     # Post creation form (POST /posts)
│   │   │   ├── PostCard.jsx     # Individual post card with populated author
│   │   │   └── PostList.jsx     # Posts grid with loading, empty, error states
│   │   ├── services/
│   │   │   └── api.js           # Fetch helpers targeting http://localhost:5000
│   │   ├── App.jsx              # Main dashboard layout & session state
│   │   ├── index.css
│   │   └── main.jsx             # Bootstrap 5 & Bootstrap Icons imports
│   ├── index.html
│   └── package.json
├── .env.example                 # Example environment variables
├── .gitignore
└── README.md
```

## Backend Architecture
The backend follows a clean layered architecture:
- **Config (`src/config/db.js`)**: Connects to MongoDB Atlas via Mongoose before the Express server begins accepting requests.
- **Models (`src/models/`)**: Defines Mongoose schemas (`User` and `Post`) and enforces validation and relationships.
- **DTOs (`src/dto/`)**: Normalizes incoming request payloads and shapes outgoing JSON responses consistently.
- **Controllers (`src/controllers/`)**: Handles business logic, input validation, database queries, and HTTP status codes.
- **Routes (`src/routes/`)**: Maps HTTP endpoints (`/users`, `/posts`) to controller functions.
- **Central Error Handler (`src/server.js`)**: Catches invalid JSON, Mongoose `ValidationError`, `CastError` (invalid ObjectId), duplicate key errors (`11000`), unknown routes (`404`), and unexpected server errors (`500`).

## Schema Relationship: `ObjectId` Refs & `populate()`
### User and Post Relationship
- **`User` (`users` collection)**: Stores `name` (required) and `email` (required, unique, lowercase).
- **`Post` (`posts` collection)**: Stores `title` (required), `content` (required), and `user` (`mongoose.Schema.Types.ObjectId` with `ref: 'User'`).

### How `ObjectId` References Work
Instead of duplicating a user's `name` and `email` inside every post document, the `Post` document stores only the `_id` of the `User` document in its `user` field. This keeps data normalized and avoids stale copies if user details change.

### How Mongoose `populate()` Works
When querying posts in `GET /posts`, the backend runs:
```js
Post.find().populate('user', 'name email')
```
Mongoose reads the `user` `ObjectId` stored on each post, looks up the matching document in the `users` collection, and replaces the `user` field in the query result with `{ _id, name, email }`.

## Installation
1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

## MongoDB Configuration
1. Copy `.env.example` to `backend/.env`:
   ```bash
   cp .env.example backend/.env
   ```
2. Set `MONGODB_URI` in `backend/.env`:
   - **MongoDB Atlas:** `mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority`
   - **Important:** If your password contains special characters such as `@`, `:`, `/`, or `#`, URL-encode them (for example, replace `@` with `%40`).
   - **Local MongoDB:** `mongodb://localhost:27017/tutedude_task34`

> **Note:** Never commit `.env` files or real credentials to Git.

## API Endpoints & Examples

### 1. Health Check
- **GET /**
- **Response (`200 OK`):**
  ```json
  {
    "status": "ok",
    "message": "TuteDude Task 34 Backend API is running"
  }
  ```

### 2. Create User
- **POST /users**
- **Request Body:**
  ```json
  {
    "name": "Rahul Sharma",
    "email": "rahul@example.com"
  }
  ```
- **Response (`201 Created`):**
  ```json
  {
    "_id": "65f1a2b3c4d5e6f7a8b9c0d1",
    "name": "Rahul Sharma",
    "email": "rahul@example.com",
    "createdAt": "2026-12-13T07:30:00.000Z"
  }
  ```

### 3. Create Post
- **POST /posts**
- **Request Body:**
  ```json
  {
    "title": "My First Post",
    "content": "This is my first post.",
    "user": "65f1a2b3c4d5e6f7a8b9c0d1"
  }
  ```
- **Response (`201 Created`):**
  ```json
  {
    "_id": "65f1a2b3c4d5e6f7a8b9c0d2",
    "title": "My First Post",
    "content": "This is my first post.",
    "user": "65f1a2b3c4d5e6f7a8b9c0d1",
    "createdAt": "2026-12-13T07:31:00.000Z"
  }
  ```

### 4. Retrieve All Populated Posts
- **GET /posts**
- **Response (`200 OK`):**
  ```json
  [
    {
      "_id": "65f1a2b3c4d5e6f7a8b9c0d2",
      "title": "My First Post",
      "content": "This is my first post.",
      "user": {
        "_id": "65f1a2b3c4d5e6f7a8b9c0d1",
        "name": "Rahul Sharma",
        "email": "rahul@example.com"
      },
      "createdAt": "2026-12-13T07:31:00.000Z"
    }
  ]
  ```

## How to Start the Application
### Start the Backend (Development Mode)
```bash
cd backend
npm run dev
```
The Express server connects to MongoDB first and then listens on `http://localhost:5000` (or the `PORT` in `backend/.env`).

### Start the Frontend (Development Mode)
```bash
cd frontend
npm run dev
```
The Vite development server runs on `http://localhost:5173` by default.

## Testing Instructions
1. Start the backend with `npm run dev` inside `backend/`.
2. Verify `GET http://localhost:5000/` returns `{ "status": "ok", ... }`.
3. Send `POST http://localhost:5000/users` with `name` and `email`, and copy the returned `_id`.
4. Send `POST http://localhost:5000/posts` with `title`, `content`, and `user` set to that `_id`.
5. Send `GET http://localhost:5000/posts` and verify each post's `user` field contains `{ "_id", "name", "email" }`.
6. Test error cases: duplicate email (`409`), missing fields (`400`), invalid `ObjectId` format (`400`), non-existent user ID (`404`), and unknown route (`404`).
