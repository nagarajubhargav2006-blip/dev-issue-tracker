# DevIssue Tracker

<<<<<<< HEAD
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
=======
A full-stack MERN-based issue and bug tracking application built using MongoDB Atlas, Express.js, React.js (Vite), and Node.js.

DevIssue Tracker provides developers with a structured platform to create, manage, search, filter, update, and discuss software issues. It helps teams organize bugs and tasks by tracking their status, priority, assignee, tags, and comments.

## Features and Functionality

- **Full Issue CRUD:** Create, view, update, and delete issues.
- **Issue Management:** Each issue includes a title, description, status, priority, assignee, and tags.
- **Search and Filtering:** Search issues by title, description, assignee, and tags.
- **Status Filtering:** Filter issues by Open, In Progress, and Resolved.
- **Priority Filtering:** Filter issues by Low, Medium, and High priority.
- **Status Summary:** View live counts of issues grouped by status.
- **Issue Comments:** Add comments with author and text to individual issues.
- **Database Persistence:** Store issues and comments in MongoDB Atlas.
- **Validation and Error Handling:** Validate required fields and handle API, database, and UI errors.

## Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| Express.js | Backend API framework |
| React.js | Frontend user interface |
| Vite | Frontend development server |
| Node.js | Backend runtime |
| CSS | Application styling |
| Code0 | AI-assisted development tool |
| Git & GitHub | Version control and repository hosting |

## Application Architecture

The application follows the MERN stack architecture, consisting of three main layers.

### 1. Frontend

- Developed using React.js and Vite.
- Provides an interactive user interface.
- Allows users to create, edit, delete, search, and filter issues.
- Displays issue status summaries.
- Supports adding comments to individual issues.
- Communicates with the backend using REST API requests.

**Frontend URL:** `http://localhost:5173`

### 2. Backend

- Developed using Node.js and Express.js.
- Provides REST API endpoints under `/api/issues`.
- Handles issue creation, retrieval, updating, and deletion.
- Manages issue comments and status summaries.
- Uses Mongoose to communicate with MongoDB Atlas.
- Includes validation and error-handling middleware.

**Backend URL:** `http://localhost:5001`

### 3. Database

- MongoDB Atlas is used as the cloud database.
- The database connection is configured using an environment variable.
- Stores issue details and associated comments.
- Ensures data persistence even after refreshing the application.

**Database:** MongoDB Atlas (Cluster0)

## Project Folder Structure

```text
dev-issue-tracker/
│
├── backend/
│   ├── src/
│   │   ├── server.js
│   │   ├── models/
│   │   │   └── Issue.js
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── middleware/
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── docs/
│   ├── dashboard-create-issue.png
│   └── issue-details-comments.png
│
└── README.md
```

## Setup and Installation Instructions

### Prerequisites

Make sure the following software is installed:

- Node.js
- npm (Node Package Manager)
- Git
- MongoDB Atlas account

### 1. Clone the Repository

Open your terminal and execute:

```bash
git clone https://github.com/nagarajubhargav2006-blip/dev-issue-tracker.git

cd dev-issue-tracker
```

### 2. Configure Environment Variables

Create a `.env` file inside the backend folder.

**backend/.env**

```ini
PORT=5001
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
```

Replace `your_mongodb_atlas_connection_string` with your actual MongoDB Atlas connection string.

Create another `.env` file inside the frontend folder.

**frontend/.env**

```ini
VITE_API_URL=http://localhost:5001
```

### 3. Install Dependencies

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

## Instructions to Run the Application

The backend and frontend must run in two separate terminal windows.

### Step 1: Start the Backend Server

Open the first terminal:

```bash
cd backend
node src/server.js
```

The backend server runs at:

`http://localhost:5001`

### Step 2: Start the Frontend Server

Open another terminal:

```bash
cd frontend
npm run dev
```

The frontend runs at:

`http://localhost:5173`

### Step 3: Open the Application

Open your browser and visit:

`http://localhost:5173`

The DevIssue Tracker application is now ready to use.

## API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/issues` | Retrieve all issues |
| POST | `/api/issues` | Create a new issue |
| GET | `/api/issues/:id` | Retrieve a single issue |
| PUT | `/api/issues/:id` | Update an issue |
| PATCH | `/api/issues/:id` | Partially update an issue |
| DELETE | `/api/issues/:id` | Delete an issue |
| POST | `/api/issues/:id/comments` | Add a comment to an issue |
| GET | `/api/issues/summary/status` | Retrieve issue counts by status |

### Issue Data Fields

Each issue contains the following information:

- `title` – Title of the issue.
- `description` – Detailed explanation of the issue.
- `status` – Current status of the issue.
- `priority` – Importance level of the issue.
- `assignee` – Person responsible for resolving the issue.
- `tags` – Labels used to categorize issues.
- `comments` – Discussion and updates related to the issue.

### Supported Status Values

- Open
- In Progress
- Resolved

### Supported Priority Values

- Low
- Medium
- High

## Screenshots and Demonstration

The following screenshots demonstrate the main functionalities of the application.


1. Dashboard and Create Issue

This screenshot shows the main dashboard, issue listing, search and filtering options, status summary, and issue creation form.

![alt text](<Screenshot 2026-12-17 at 11.55.54 PM.png>)


2. Issue Details and Comments

This screenshot shows issue details, editing and deletion options, quick status and priority updates, and the comment section.


![alt text](<Screenshot 2026-12-17 at 11.56.12 PM.png>)

### 1. Dashboard and Create Issue

![Dashboard and Create Issue](docs/dashboard-create-issue.png)

### 2. Issue Details and Comments

![Issue Details and Comments](docs/issue-details-comments.png)

## Code0 Development Activities

Code0, an AI-assisted development tool available through the VS Code extension, was used to support different stages of application development.

### 1. Mongoose Schema and Backend API Setup

**How Code0 helped:**
- Assisted in creating the Mongoose Issue schema.
- Helped structure Express routes and controllers.
- Supported CRUD operations, status summaries, and comment functionality.

**Independent Verification:**
- Tested backend API endpoints.
- Verified the MongoDB Atlas connection.
- Checked whether issues and comments were successfully saved in the database.

**Final Outcome:**

A working Express backend running on port 5001 with MongoDB Atlas integration.

### 2. React + Vite Frontend and API Integration

**How Code0 helped:**
- Assisted in setting up the React + Vite frontend.
- Helped integrate frontend components with backend REST APIs.
- Supported issue creation, editing, deletion, searching, and filtering.
- Assisted in implementing comment functionality.

**Independent Verification:**
- Tested creating and updating issues.
- Verified status and priority filtering.
- Tested searching and adding comments.
- Reloaded the application to confirm database persistence.

**Final Outcome:**

An interactive React frontend running on port 5173 and successfully connected to the backend.

### 3. UI Text and Select Dropdown Visibility Fix

**How Code0 helped:**
- Helped identify CSS styling issues.
- Suggested improvements to heading, input, label, and dropdown visibility.
- Assisted in improving readability across the interface.

**Independent Verification:**
- Updated `frontend/src/App.css`.
- Performed a hard browser reload.
- Verified that labels, inputs, and dropdown options were clearly visible.

**Final Outcome:**

Improved UI readability and usability across desktop and smaller viewports.

### 4. Pull Request Merge and Repository Documentation

**How Code0 helped:**
- Assisted with the GitHub pull request workflow.
- Helped organize the README documentation.
- Supported repository setup and documentation improvements.

**Independent Verification:**
- Checked Git status and commit history.
- Verified that Pull Request #1 was merged into the main branch.
- Reviewed the rendered README file on GitHub.

**Final Outcome:**

A clean main branch with completed documentation and a public GitHub repository ready for submission.

## Known Limitations

- The application is currently configured for local development.
- User authentication and authorization are not implemented.
- Production cloud deployment is not configured.
- Search and status/priority filtering operate on the issues loaded in the frontend.
- The application requires an active MongoDB Atlas connection to store and retrieve data.

## Future Enhancements

The following features can be added in future versions:

- User registration and login.
- Role-based access control.
- Email notifications for issue updates.
- File and image attachments.
- Advanced search and filtering.
- Issue assignment notifications.
- Production deployment using cloud hosting.
- Team collaboration features.

## GitHub Repository

**Repository:** https://github.com/nagarajubhargav2006-blip/dev-issue-tracker

## Conclusion

DevIssue Tracker is a full-stack MERN application designed to simplify software issue and bug management. It provides an organized platform for creating, tracking, updating, and discussing issues. By integrating React, Express.js, Node.js, and MongoDB Atlas, the application demonstrates the practical implementation of full-stack web development concepts.

---

**Developed using:** MongoDB Atlas, Express.js, React.js, Node.js, and Vite.

**AI Development Assistance:** Code0 VS Code Extension.
>>>>>>> 1398136 (docs: finalize README and add screenshots)
