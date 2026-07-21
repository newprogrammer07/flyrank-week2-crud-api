# Task API - SQLite Upgraded

A completely persistent RESTful API that manages a to-do list using the four CRUD operations (Create, Read, Update, Delete). Built with Node.js, Express, and better-sqlite3.

## How to Install & Run
Run the following command in your terminal to install the dependencies and start the server on `localhost:3000`:
\`\`\`bash
npm install
node index.js
\`\`\`

## API Endpoints

| CRUD Operation | HTTP Method | Endpoint | Meaning |
| :--- | :--- | :--- | :--- |
| Read (All) | GET | `/tasks` | List all tasks |
| Read (Single) | GET | `/tasks/:id` | Get task by ID |
| Create | POST | `/tasks` | Add a new task |
| Update | PUT | `/tasks/:id` | Change a task |
| Delete | DELETE | `/tasks/:id` | Remove a task |
| Documentation| GET | `/docs` | View Swagger UI |
| Health Check | GET | `/health` | Check if server is alive |

## Swagger UI Documentation
![Swagger UI](<Screenshot 2026-07-20 231844.png>)

## Stage 4 Exploration
**Query run:** `SELECT * FROM tasks WHERE done = 1;` 
**Result:** It successfully returned only the tasks that were marked as completed in the database.

![Database Viewer](db_screenshot.png)

Local Database Setup: 
Run docker run --name taskdb -e POSTGRES_PASSWORD=dev -e POSTGRES_DB=tasks -p 5432:5432 -v taskdata:/var/lib/postgresql/data -d postgres:16 to start the database.