Study Tracker — Full-Stack To-Do List Application

A full-stack to-do list application built with a React (Vite) frontend and a Node.js / Express REST API backend. Users can view, add, and delete study tasks with client- and server-side validation and full-stack error handling.

Tech Stack

• Frontend: React, Vite, Tailwind CSS, Fetch API
• Backend: Node.js, Express, CORS, dotenv

Project Structure

Show Code
Download diagram SVG

Setup & Running Locally


1. Start the Backend Server

bash
cd backend
npm install
npm start
Use code with caution.
The Express API server runs on http://localhost:3000.

2. Start the Frontend Client

bash
cd frontend/vite-project
npm install
npm run dev
Use code with caution.
The React app runs on http://localhost:5173.

API Documentation

Base URL: http://localhost:3000/api/todos

Endpoints Overview


Method	Endpoint	Description
GET
	/api/todos/	Retrieve all existing to-do items
POST
	/api/todos/	Create a new to-do item
DELETE
	/api/todos/	Delete a to-do item by ID

Endpoints OverviewExport to Sheets

1. Get All To-Dos

• URL: /api/todos/
• Method: GET
• Request Body: None
Success Response (200 OK — Items Present):
json
{
  "todos": [
    {
      "id": 1735500000000,
      "text": "Study React",
      "isComplete": false
    }
  ]
}
Use code with caution.
Success Response (200 OK — Empty List):
json
{
  "message": "no todos present"
}
Use code with caution.

2. Create a To-Do

• URL: /api/todos/
• Method: POST
• Headers: Content-Type: application/json
Request Body:
json
{
  "text": "Study React"
}
Use code with caution.
Success Response (201 Created):
json
{
  "todo": {
    "id": 1735500000000,
    "text": "Study React",
    "isComplete": false
  }
}
Use code with caution.
Validation Error Response (400 Bad Request):
json
{
  "message": "text must be given"
}
Use code with caution.

3. Delete a To-Do

• URL: /api/todos/
• Method: DELETE
• Headers: Content-Type: application/json
Request Body:
json
{
  "id": 1735500000000
}
Use code with caution.
Success Response (200 OK):
json
{
  "deletedTodo": {
    "id": 1735500000000,
    "text": "Study React",
    "isComplete": false
  }
}
Use code with caution.
Validation / Not Found Error Response (400 Bad Request):
json
{
  "message": "id must be given"
}
Use code with caution.
or
json
{
  "message": "todo of that id doesn't exist"
}
Use code with caution.

General Error Responses

• 404 Not Found (Unknown Route):json
{
  "message": "Route not found"
}
Use code with caution.
• 500 Internal Server Error:json
{
  "message": "internal server error"
}
Use code with caution.

Features & Implementation Highlights

• Side Effects (useEffect): Automatically fetches existing tasks from GET /api/todos/ when the app mounts.
• Reusable Functional Components & Props: TodoTemp receives task data (id, text, isComplete) and callbacks (deleteTodo) from App via props.
• Client & Server Validation: Enforces non-empty input on the frontend and validates/trims text and id payloads on the Express backend.
• Separation of Concerns: Backend follows an MVC structure (routes, controllers, models, middleware) decoupled from the React UI.