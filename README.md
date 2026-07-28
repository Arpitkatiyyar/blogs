# Blog Platform

A complete full-stack blog application with authentication, post management, and comment support.

## Overview

This project is split into a React frontend and an Express backend. The frontend is built with Vite, React Router, Tailwind CSS, and Axios. The backend uses Node.js, Express.js, JWT authentication, bcryptjs password hashing, and Mongoose-based data models.

The app supports:

- user registration and login
- JWT-protected routes
- creating, editing, and deleting posts
- viewing all posts and a single post page
- adding comments to posts
- deleting only your own comments
- responsive UI styling with Tailwind CSS
- client-side and server-side validation
- REST-style API responses with status codes and error handling

## Tech Stack

Frontend:

- React 18
- Vite
- React Router DOM
- Axios
- Tailwind CSS

Backend:

- Node.js
- Express.js
- MongoDB / Mongoose
- JWT
- bcryptjs
- cors
- dotenv

## Project Structure

```text
blog-platform/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── package.json
│   └── .env.example
├── package.json
└── README.md
```

## Core Features

### Authentication

- Register with username, email, and password
- Login with email and password
- Passwords are hashed with bcryptjs before storage
- JWT tokens are issued on successful login and registration
- Protected routes require a Bearer token

### Posts

- Authenticated users can create posts
- Users can edit and delete only their own posts
- All visitors can view the full list of posts
- Any visitor can open a single post page

### Comments

- Authenticated users can add comments to posts
- Users can delete only their own comments
- Comment data is returned with the post payload for display on the frontend

### Frontend UX

- Responsive layout with Tailwind CSS
- Protected navigation based on login state
- Local storage keeps the current user session on refresh
- Inline form validation for required fields and password length

## Backend Architecture

The backend follows an MVC-style structure:

- routes define the API endpoints
- controllers contain request handling and business logic
- middleware protects authenticated routes
- models describe the domain entities
- utils/dataStore.js centralizes the persistence layer behavior

The server exposes a health check endpoint and the REST API under `/api`.

## API Endpoints

Authentication:

- `POST /api/auth/register` - create a new user
- `POST /api/auth/login` - authenticate an existing user

Posts:

- `GET /api/posts` - list all posts
- `GET /api/posts/:id` - fetch one post with its comments
- `POST /api/posts` - create a new post, protected
- `PUT /api/posts/:id` - update a post you own, protected
- `DELETE /api/posts/:id` - delete a post you own, protected

Comments:

- `POST /api/comments/:postId` - add a comment to a post, protected
- `DELETE /api/comments/:id` - delete your own comment, protected

Health:

- `GET /api/health` - server health check

## Environment Variables

Copy the example file from `server/.env.example` to `server/.env`.

Default values:

- `PORT=5000`
- `MONGO_URI=mongodb://127.0.0.1:27017/blog-platform`
- `JWT_SECRET=supersecretjwtkey`
- `NODE_ENV=development`

If `MONGO_URI` is omitted, the server starts with an in-memory fallback. That is useful for local development, but MongoDB is still the recommended persistent setup.

## Setup

1. Install dependencies from the repository root.
2. Install dependencies inside `client/` and `server/` if you are running each app separately.
3. Copy `server/.env.example` to `server/.env`.
4. Make sure MongoDB is available locally or update `MONGO_URI` to point to your database.

## Run Commands

Run both frontend and backend from the project root:

```powershell
npm run dev
```

Run only the backend:

```powershell
cd server
npm run dev
```

Run only the frontend:

```powershell
cd client
npm run dev
```

Build the frontend for production:

```powershell
cd client
npm run build
```

Preview the production build:

```powershell
cd client
npm run preview
```

## What The App Does

### User flow

1. A visitor registers or logs in.
2. The backend returns a JWT token and user object.
3. The frontend stores the session locally.
4. The user can create posts, edit or delete their own posts, and add comments.
5. Comments and author metadata are shown on the post detail page.

### Validation

The app includes validation on both ends:

- frontend checks for required inputs and minimum password length
- backend validates missing fields, authentication, and ownership
- unauthorized edits and deletes return proper HTTP status codes

## Notes

- The frontend communicates with the backend through Axios and the Vite proxy configuration.
- Authentication is handled with JWT Bearer tokens in the `Authorization` header.
- User sessions are stored in `localStorage` so the UI persists after refresh.
- The backend currently supports MongoDB when `MONGO_URI` is present and falls back to in-memory behavior when it is not.

## Troubleshooting

- If port 5000 is already in use, stop the existing Node process before running the server.
- If the frontend cannot reach the API, confirm the backend is running and the Vite proxy is enabled.
- If MongoDB is unavailable, either start a local instance or set `MONGO_URI` to a valid connection string.
