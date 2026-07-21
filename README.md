# Task API - Week 2 Backend Assignment

A small RESTful API that manages a to-do list using the four CRUD operations (Create, Read, Update, Delete). Built with Node.js and Express. Data is stored in-memory.

## How to Install & Run
Run the following command in your terminal to install the dependencies and start the server on `localhost:3000`:
\`\`\`bash
npm install && node index.js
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

## Example curl Output
Here is the output of creating a new task using a `POST` request:

\`\`\`bash
curl.exe -i -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d "{\"title\":\"Buy milk\"}"

HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 38
ETag: W/"26-4OxE98VKIJwNrRdp5OL4uWOZmis"
Date: Mon, 20 Jul 2026 17:49:24 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":4,"title":"Buy milk","done":false}
\`\`\`

## Swagger UI Documentation
![alt text](<Screenshot 2026-07-20 231844.png>)

### Stage 4 Exploration
Query run: `SELECT * FROM tasks WHERE done = 1;` 
Result: It successfully returned only the tasks that were marked as completed in the database.