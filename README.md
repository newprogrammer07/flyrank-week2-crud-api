# Task API - PostgreSQL & Docker Containerized

A fully containerized RESTful API that manages a to-do list using the four CRUD operations (**Create, Read, Update, Delete**). Built with **Node.js**, **Express**, **PostgreSQL**, and orchestrated using **Docker Compose**.

This project evolved through multiple stages:

| Stage        | Enhancement                                    |
| ------------ | ---------------------------------------------- |
| Assignment 1 | REST API with Swagger Documentation            |
| Assignment 2 | Persistent Database Storage & Verification     |
| Assignment 3 | PostgreSQL Migration & Docker Containerization |

---

# Architecture Highlights

| Feature                 | Description                                                                        |
| ----------------------- | ---------------------------------------------------------------------------------- |
| REST API                | Built using Express.js following REST principles                                   |
| Database Migration      | Upgraded from SQLite to PostgreSQL                                                 |
| Repository Pattern      | Implemented `postgresRepository.js` to separate database logic from route handlers |
| Docker Containerization | API and PostgreSQL run in separate containers                                      |
| Docker Networking       | Containers communicate through an isolated Docker network                          |
| Persistent Storage      | PostgreSQL data stored using Docker volumes                                        |
| Swagger Documentation   | Interactive API testing and documentation                                          |

---

# Tech Stack

* Node.js
* Express.js
* PostgreSQL
* Docker
* Docker Compose
* Swagger UI

---

# How to Run the Project

## Prerequisites

Install and start Docker Desktop.

## Build and Start Containers

```bash id="ggav9p"
docker compose up --build
```

Run in detached mode:

```bash id="3udux4"
docker compose up -d --build
```

Stop containers:

```bash id="gqap7t"
docker compose down
```

---

# Application URLs

| Service               | URL                          |
| --------------------- | ---------------------------- |
| API Server            | http://localhost:3000        |
| Swagger Documentation | http://localhost:3000/docs   |
| Health Check          | http://localhost:3000/health |

---

# PostgreSQL Configuration

| Setting        | Value    |
| -------------- | -------- |
| Database Name  | tasks    |
| Username       | postgres |
| Password       | dev      |
| Container Port | 5432     |
| Host Port      | 5434     |

### Networking Note

The PostgreSQL container communicates internally using port **5432** inside the Docker network.

To avoid conflicts with any PostgreSQL installation already running on the host machine, the container port is mapped to **5434** externally.

---

# API Endpoints

| CRUD Operation | HTTP Method | Endpoint     | Meaning                  |
| :------------- | :---------- | :----------- | :----------------------- |
| Read (All)     | GET         | `/tasks`     | List all tasks           |
| Read (Single)  | GET         | `/tasks/:id` | Get task by ID           |
| Create         | POST        | `/tasks`     | Add a new task           |
| Update         | PUT         | `/tasks/:id` | Change a task            |
| Delete         | DELETE      | `/tasks/:id` | Remove a task            |
| Documentation  | GET         | `/docs`      | View Swagger UI          |
| Health Check   | GET         | `/health`    | Check if server is alive |

---

# Assignment 1: Swagger API Documentation

Swagger UI was integrated to provide interactive API documentation and testing capabilities.

## Swagger Features

* Interactive endpoint testing
* Request/response schemas
* API documentation in browser
* Easy endpoint exploration

### Swagger UI Screenshot

![Swagger UI](swagger_ui.png)

---

# Assignment 2: Database Persistence Verification

To verify that task data was being correctly stored and retrieved from the database, queries were executed directly against the database.

## Query Executed

```sql id="v5fgrx"
SELECT * FROM tasks WHERE done = true;
```

## Result

The query successfully returned only the tasks that were marked as completed.

This verified that:

* Task status updates were stored correctly.
* Database persistence was functioning.
* CRUD operations were interacting with the database successfully.

### Database Verification Screenshot

![Database Viewer](db_screenshot.png)

---

# Assignment 3: PostgreSQL Migration & Docker Containerization

The project was upgraded from a locally running application to a fully containerized environment.

## Docker Compose Architecture

The application uses a `compose.yml` file to orchestrate multiple services simultaneously.

### Services

| Service  | Purpose             |
| -------- | ------------------- |
| api      | Express REST API    |
| postgres | PostgreSQL Database |

### Startup Workflow

1. Docker Compose creates a dedicated network.
2. PostgreSQL container starts.
3. Database tables are automatically created.
4. Initial seed data is inserted.
5. Express API connects to PostgreSQL.
6. API becomes available on port 3000.

---

## Docker Container Verification

The following screenshot demonstrates that both containers are running successfully through Docker Compose.

### Docker Containers Screenshot

![Docker Containers Running](docker-compose.png)

---

# Data Persistence

A Docker volume is used to persist PostgreSQL data.

```yml id="vkh7nc"
volumes:
  taskdata:
```

Container Mapping:

```yaml id="jlwmzk"
volumes:
  - taskdata:/var/lib/postgresql/data
```

This ensures that data remains available even if containers are stopped and restarted.

---

# Sample Task Object

```json id="sihh90"
{
  "id": 1,
  "title": "Complete Docker Assignment",
  "done": false
}
```

---

# Health Check Endpoint

### Request

```http id="tjrqyv"
GET /health
```

### Response

```json id="z9a40v"
{
  "status": "OK"
}
```

---


