# AGENTS.md — CareerPilot AI

## Project goal
Build and maintain CareerPilot AI, a local-first placement preparation and job application tracker for early-career candidates.

## Architecture
- `backend/`: Java 21, Spring Boot 3, Maven, REST API, H2 for local development.
- `frontend/`: React + Vite.
- Backend API base path: `/api`.
- The frontend uses `VITE_API_BASE_URL`; default local backend is `http://localhost:8080/api`.

## Working rules
1. Read this file and `README.md` before changing code.
2. Keep the application beginner-friendly and accessible.
3. Validate user input; never store passwords, API keys, or confidential data in source control.
4. Prefer small, focused changes and explain trade-offs.
5. Add or update tests for every behavior change.
6. Run backend tests with `cd backend && ./mvnw test` (or `mvn test` if Maven is installed).
7. Run frontend checks with `cd frontend && npm install && npm run build`.
8. Do not claim a test passed unless it was actually run and passed.
9. Do not add real personal resumes, employer data, customer data, or credentials to the repository.
10. Keep API responses and UI error messages understandable.

## Definition of done
- Feature works from the UI and API.
- Input validation and error states are handled.
- Relevant tests are added.
- README and evidence notes are updated.
- No secrets or private data are committed.
