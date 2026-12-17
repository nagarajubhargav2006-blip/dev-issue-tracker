# DevIssue Tracker

A full-stack MERN issue and bug tracker built with MongoDB Atlas (`Cluster0`), Express.js, React (Vite), and Node.js. It gives developers a structured place to create, search, filter, update, and discuss issues with statuses, priorities, assignees, tags, status summaries, and comments.

## Features and Functionality
- **Full Issue CRUD:** Create, read, update, and delete issues with `title`, `description`, `status`, `priority`, `assignee`, and `tags`.
- **Search and Filtering:** Filter issues by status (`Open`, `In Progress`, `Resolved`) or priority (`Low`, `Medium`, `High`), and search across titles, descriptions, assignees, and tags.
- **Status Summary:** View live counts of issues grouped by status.
- **Issue Comments:** Add comments (`author`, `text`) to individual issues persisted in MongoDB Atlas.
- **Validation and Error Handling:** Validate required fields and handle API, database, and UI errors cleanly.

## Technologies Used
- **Database:** MongoDB Atlas (`Cluster0`) with Mongoose
- **Backend:** Node.js and Express.js (`http://localhost:5001`)
- **Frontend:** React.js with Vite (`http://localhost:5173`)
- **AI Development Tool:** Code0 VS Code Extension

## Application Architecture
- **`backend/`:** Express.js server exposing REST endpoints under `/api/issues`, Mongoose `Issue` model, controllers, routes, and error-handling middleware connected to MongoDB Atlas (`Cluster0`).
- **`frontend/`:** React + Vite single-page UI configured via `VITE_API_URL` that fetches issue lists and status summaries, handles create, edit, delete, search, filter, and comment workflows, and reflects backend updates.

## Setup and Installation Instructions

### 1. Clone the repository
```bash
git clone [https://github.com/nagarajubhargav2006-blip/dev-issue-tracker.git](https://github.com/nagarajubhargav2006-blip/dev-issue-tracker.git)
cd dev-issue-tracker
