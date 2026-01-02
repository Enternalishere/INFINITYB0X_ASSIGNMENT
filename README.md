# Full-Stack Task Manager

A production-quality Task Management application built with the MERN stack (MongoDB, Express, React, Node.js), featuring AWS Lambda-style authentication and AI-powered task suggestions.

## 🚀 Features

- **Task Management**: Create, Read, Update, Delete (CRUD) tasks.
- **Filtering**: Filter tasks by Status (Pending, In Progress, Completed) and Priority (Low, Medium, High).
- **AI Integration**: "Suggest Task Title" feature powered by a mock AI service (extensible to OpenAI/Gemini).
- **Authentication**: Secure login flow designed to mimic AWS Lambda + API Gateway architecture.
- **Activity Logging**: Tracks all task activities (creation, status changes, deletions) and displays them in a real-time log.
- **Responsive UI**: Built with React and Tailwind CSS for a modern, mobile-friendly interface.
- **Confirmation Modals**: safe deletion workflows.

## 🛠️ Tech Stack

### Frontend
- **React**: UI Library (Vite)
- **Tailwind CSS**: Styling
- **Framer Motion**: Animations
- **Axios**: API Requests
- **Lucide React**: Icons
- **React Router DOM**: Routing

### Backend
- **Node.js & Express**: Server framework
- **MongoDB & Mongoose**: Database
- **JWT**: Authentication
- **Helmet & Morgan**: Security and Logging

### Cloud / Microservices
- **AWS Lambda (Simulated)**: Login function logic provided in `aws-lambda/login.js`.
- **Local Mock**: The server includes a local mock of the Lambda behavior for seamless local development.

## 📂 Folder Structure

```
/
├── client/                 # Frontend React App
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components (Login, Tasks)
│   │   ├── services/       # API, Auth, and AI services
│   │   └── utils/          # Helper functions
│   └── ...
├── server/                 # Backend Express App
│   ├── config/             # DB Connection
│   ├── controllers/        # Route logic
│   ├── models/             # Mongoose Models (Task, ActivityLog)
│   ├── routes/             # API Routes
│   └── ...
└── aws-lambda/             # AWS Lambda Function Code
    └── login.js            # Login handler logic
```

## ⚡ Setup Steps

### Prerequisites
- Node.js (v16+)
- MongoDB (Local or Atlas)

### 1. Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment:
   - The `.env` file is pre-configured with defaults.
   - Default MongoDB URI: `mongodb://localhost:27017/taskmanager`
   - Default Port: `5000`
4. Start the server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser at `http://localhost:5173` (or the port shown in terminal).

### 3. Login
- **Username**: `admin`
- **Password**: `password`
- *Note: This authenticates against the local Lambda mock.*

## 🧠 AWS Lambda Integration

In a real production environment, the login flow would work as follows:
1. Frontend sends credentials to AWS API Gateway.
2. API Gateway triggers the Lambda function (`aws-lambda/login.js`).
3. Lambda verifies credentials and returns a JWT.
4. Frontend receives the JWT and includes it in subsequent requests to the Express backend.
5. Express backend verifies the JWT.

**Current Implementation**:
- The `aws-lambda/login.js` file contains the exact code to be deployed to AWS Lambda.
- For local development ease, `server/controllers/authController.js` simulates this logic, allowing you to run the full stack locally without an active AWS account.

## 🤖 AI Integration Panel

The "Suggest Task Title" feature mimics an AI call.
- **Location**: Inside the "New Task" / "Edit Task" modal.
- **Usage**: Type a description, click "Suggest Title", and the system will generate a summary title.
- **Implementation**: `client/src/services/aiService.js` contains the mock logic. In production, this would call OpenAI's API.

## 🧪 Quality & Best Practices
- **Clean Architecture**: Separation of concerns (MVC backend, Service layer frontend).
- **Error Handling**: Try/catch blocks in async functions, user-friendly error messages.
- **Styling**: Consistent Tailwind utility classes.
- **Code Style**: Functional components, Hooks, Async/Await.

## 🔮 Possible Improvements
- Deploy Backend to Render/Heroku.
- Deploy Frontend to Vercel/Netlify.
- Replace Mock AI with real OpenAI API call.
- Add user registration.
