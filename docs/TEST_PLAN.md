# Test Plan

## Automated tests
Run `cd backend && mvn test`.
- Resume analyzer identifies known skills.
- Empty resume returns actionable guidance.
- Keyword matcher identifies overlap and missing keywords.

## Manual API checks
Use the frontend or curl:
- `GET http://localhost:8080/api/jobs`
- `POST http://localhost:8080/api/jobs` with JSON containing `company` and `role`.
- `GET http://localhost:8080/api/dashboard`
- `POST http://localhost:8080/api/analyze/resume`
- `POST http://localhost:8080/api/analyze/match`
- `GET http://localhost:8080/api/interview/questions?category=SQL`

## Frontend
Run `cd frontend && npm install && npm run build`, then `npm run dev`.
Verify responsive layout, form validation, loading state, error state, status updates, deletion confirmation, and all four navigation views.

## Known MVP limitations
- No user accounts or multi-user isolation.
- H2 is intended for local/demo use, not production deployment.
- Resume review and job matching are simple heuristics, not AI-generated hiring assessments.
- No end-to-end browser tests yet.
