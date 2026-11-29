# Mini Issue Tracker

A small full-stack issue tracker (a simplified Jira/Linear). Users can create, view, update, delete, filter and search software issues.

**Stack:** Java 17 · Spring Boot 4 · Spring Data JPA (Hibernate) · MySQL · React (Vite)

![Issue list](docs/screenshots/list.png)

## Architecture

```
React (Vite)
    ↓  HTTP / JSON
IssueController      (HTTP only: routing, status codes, validation trigger)
    ↓
IssueService         (business rules, DTO mapping, "not found" handling)
    ↓
IssueRepository      (Spring Data JPA, no hand-written SQL)
    ↓
MySQL                (issues table, created by Hibernate)
```

Each layer only talks to the one directly below it. The controller never touches the repository, and the entity is never exposed directly: requests and responses use DTOs.

## Project structure

```
issue-tracker/
├── issueTrackerBackend/
│   └── src/main/java/com/project/issueTrackerBackend/
│       ├── controller/   IssueController, HealthCheck
│       ├── service/      IssueService
│       ├── repository/   IssueRepository
│       ├── model/        Issue (entity), Status, Priority (enums)
│       ├── dto/          IssueRequest, IssueResponse, ErrorResponse
│       ├── exception/    IssueNotFoundException, GlobalExceptionHandler
│       └── config/       CorsConfig
├── issueTrackerFrontend/
│   └── src/
│       ├── api/          issueApi.js (all HTTP calls live here)
│       ├── components/   IssueForm, IssueList, IssueCard, SearchBar, StatusFilter
│       └── pages/        HomePage, IssueDetailPage
└── docs/screenshots/
```

## Getting started

### Prerequisites

- JDK 17 or newer
- Node.js 20 or newer
- MySQL 8 or newer

### 1. Database

Log in to MySQL as an admin user and run:

```sql
CREATE DATABASE issue_tracker;
CREATE USER 'issue_app'@'localhost' IDENTIFIED BY 'choose_a_password';
GRANT ALL PRIVILEGES ON issue_tracker.* TO 'issue_app'@'localhost';
FLUSH PRIVILEGES;
```

The `issues` table is created automatically by Hibernate on first start.

### 2. Backend

The database password is read from the `DB_PASSWORD` environment variable, so it is never stored in the repo.

```bash
cd issueTrackerBackend
DB_PASSWORD='choose_a_password' ./mvnw spring-boot:run
```

The API runs at `http://localhost:8080`. Check it with:

```bash
curl http://localhost:8080/healthCheck
```

To use a different database user or URL, edit `src/main/resources/application.yml`.

### 3. Frontend

```bash
cd issueTrackerFrontend
npm install
npm run dev
```

Open `http://localhost:5173`. The backend allows this origin through CORS (see `CorsConfig`). To point the frontend at a different API address, set `VITE_API_URL`.

## API

Base path: `/api/issues`

| Method | Endpoint | Description | Success |
|---|---|---|---|
| POST | `/api/issues` | Create an issue | 201 |
| GET | `/api/issues` | List all issues | 200 |
| GET | `/api/issues?status=OPEN` | Filter by status | 200 |
| GET | `/api/issues?search=login` | Search by title (case-insensitive) | 200 |
| GET | `/api/issues?status=OPEN&search=login` | Filter and search together | 200 |
| GET | `/api/issues/{id}` | Get one issue | 200 |
| PUT | `/api/issues/{id}` | Update an issue (including its status) | 200 |
| DELETE | `/api/issues/{id}` | Delete an issue | 204 |

**Allowed values:** `status` is `OPEN`, `IN_PROGRESS` or `CLOSED` (default `OPEN`). `priority` is `LOW`, `MEDIUM` or `HIGH` (default `MEDIUM`).

### Example

```bash
curl -X POST http://localhost:8080/api/issues \
  -H "Content-Type: application/json" \
  -d '{"title":"Login button not working","description":"Clicking login does nothing.","status":"OPEN","priority":"HIGH"}'
```

```json
{
  "id": 1,
  "title": "Login button not working",
  "description": "Clicking login does nothing.",
  "status": "OPEN",
  "priority": "HIGH",
  "createdAt": "2026-11-29T23:36:27.212247",
  "updatedAt": "2026-11-29T23:36:27.212247"
}
```

### Errors

All errors use one JSON shape:

```json
{ "status": 404, "message": "Issue not found with id: 9999", "timestamp": "2026-11-29T23:40:00.123" }
```

| Case | Status |
|---|---|
| Issue id does not exist | 404 |
| Blank or missing title, or a field over its length limit | 400 |
| Invalid enum value or malformed JSON | 400 |
| Invalid query parameter or path value (e.g. `?status=banana`) | 400 |

## Design decisions

- **DTOs instead of exposing the entity.** Clients cannot set `id`, `createdAt` or `updatedAt`.
- **Enums stored as strings** (`@Enumerated(EnumType.STRING)`), so reordering an enum can never silently change existing rows.
- **Timestamps set by JPA lifecycle callbacks** (`@PrePersist`, `@PreUpdate`), so no code path can forget them.
- **Filtering and search run on the server** through derived Spring Data queries, not in the browser.
- **One global exception handler** gives every error the same format.
- **All HTTP calls live in one file** (`api/issueApi.js`), so components never build URLs.
- **Debounced search** (300 ms) avoids a request on every keystroke, and stale responses are ignored.
- **`PUT` replaces the whole issue.** The UI sends the full object when only the status changes.

## Out of scope

Authentication, notifications, WebSockets, AI features, Docker and microservices were left out on purpose, to keep the fundamentals solid.