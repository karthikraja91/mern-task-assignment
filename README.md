# Task Management App

A full-stack **Task Management** application built with:

- **Frontend:** React + Vite  
- **Backend:** Node.js + Express  
- **Database:** DynamoDB Local (via AWS SDK v3)  
- **Features:** CRUD, edit/delete tasks, pagination, completed status, table layout  

---

## Features

- Create, Read, Update, and Delete tasks  
- Tasks have:
  - `id` (UUID)  
  - `title`  
  - `completed` (boolean)  
  - `createdAt` (timestamp)  
- **Table view** with **Edit** and **Delete** icons  
- **Pagination** support  
- Form is **centered on page**  
- CORS enabled for React frontend  

---

## Project Structure

project-root/
├── client/ # React + Vite frontend
│ ├── src/
│ │ ├── api/ # Axios API calls
│ │ ├── components/ # TaskForm, TaskList, TaskItem
│ │ ├── pages/ # Home page
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── package.json
│ └── .env # VITE_API_URL=http://localhost:3003/api/tasks

├── server/ # Node.js + Express backend
│ ├── index.js
│ ├── routes/
│ ├── controllers/
│ ├── db/
│ │ └── dynamodb.js
│ └── utils/
├── README.md
└── package.json


---

## Prerequisites

- Node.js >= 18  
- NPM >= 9  
- Docker (for DynamoDB Local)  

---

## Installation Steps

### 1. Start DynamoDB Local

```bash
docker run -p 8000:8000 amazon/dynamodb-local

### 2. Backend Setup (Node.js + Express)

cd server
npm install express dotenv uuid cors @aws-sdk/client-dynamodb @aws-sdk/lib-dynamodb


Optional dev dependency for auto-reload:

npm install --save-dev nodemon


Add scripts in package.json:

"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}


Create .env file:

TASK_TABLE=Tasks
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=dummy
AWS_SECRET_ACCESS_KEY=dummy


Run backend:

npm start
# or for development
npm run dev


Backend runs at: http://localhost:3003

### - 3. Frontend Setup (React + Vite)
cd client
npm install react react-dom react-icons axios
npm create vite@latest .   # choose React + JSX
npm install


Create .env file:

VITE_API_URL=http://localhost:3003/api/tasks


Run frontend:

npm run dev


Open browser: http://localhost:5173

Usage

Add a new task using the form

View tasks in table format

Edit or delete tasks using the icons

Toggle completion with the checkbox

Navigate pages using Next Page button

API Endpoints
Method	Endpoint	Description
GET	/api/tasks	List tasks (supports limit & lastKey)
GET	/api/tasks/:id	Get a single task
POST	/api/tasks	Create a task
PUT	/api/tasks/:id	Update a task
DELETE	/api/tasks/:id	Delete a task

### - Notes

CORS is enabled for frontend (http://localhost:5173)

DynamoDB Local ignores credentials, but AWS SDK v3 requires dummy keys