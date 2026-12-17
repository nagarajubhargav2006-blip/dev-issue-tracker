# DevIssue Tracker

A full-stack MERN issue and bug tracker built with MongoDB Atlas, Express, React (Vite), and Node.js.

## Tech Stack
- **Database:** MongoDB Atlas (`Cluster0`) with Mongoose
- **Backend:** Node.js + Express (`http://localhost:5001`)
- **Frontend:** React + Vite (`http://localhost:5173`)

## Environment Variables

### `backend/.env`
Configure your MongoDB Atlas connection string, server port, and allowed frontend origin (see `backend/.env.example`):
- `PORT=5001`
- `MONGO_URI=your_mongodb_atlas_connection_string`
- `CLIENT_URL=http://localhost:5173`

### `frontend/.env`
- `VITE_API_URL=http://localhost:5001`

## Running Locally

1. **Start the backend** (from `backend/`):
   ```bash
   npm install
   node src/server.js
   ```

2. **Start the frontend** (from `frontend/`):
   ```bash
   npm install
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.

## API Endpoints
- `GET /api/issues` — List issues
- `POST /api/issues` — Create an issue (`title`, `description`, `status`, `priority`, `assignee`, `tags`)
- `GET /api/issues/:id` — Get a single issue
- `PUT` / `PATCH /api/issues/:id` — Update an issue
- `DELETE /api/issues/:id` — Delete an issue
- `POST /api/issues/:id/comments` — Add a comment (`author`, `text`)
- `GET /api/issues/summary/status` — Get issue counts by status
