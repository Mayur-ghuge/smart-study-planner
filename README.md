# Smart Study Planner

A starter full-stack study planner with a Spring Boot backend and React frontend.

## Backend

Location: `backend/`

### Run

1. Open a terminal in `backend/`
2. Build and run:
   ```bash
   mvn spring-boot:run
   ```
3. The API will be available at `http://localhost:8080`
4. H2 console: `http://localhost:8080/h2-console`

## Frontend

Location: `frontend/`

### Run

1. Open a terminal in `frontend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the app:
   ```bash
   npm start
   ```
4. The React app will run on `http://localhost:3000`

## Project Structure

- `backend/` — Spring Boot REST API for managing subjects
- `frontend/` — React UI to add subjects and build a study plan
- `database/` — example SQL schema for subject storage

## Notes

- The React frontend proxies API requests to `http://localhost:8080`
- Spring Boot uses an in-memory H2 database by default
