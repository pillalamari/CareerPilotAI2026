# CareerPilot AI

CareerPilot AI is a full-stack career preparation workspace for students and fresh graduates. It combines job application tracking, resume text feedback, job-description matching, interview practice, and a progress dashboard.

> This repository is a new portfolio project. It does not contain real candidate data, employer code, or API credentials.

## Features
- Track applications and update their status.
- Dashboard counts applications and interview-stage opportunities.
- Paste resume text and receive transparent, rule-based improvement feedback.
- Compare resume text with a job description and see matching keywords.
- Browse Java, SQL, DSA, and HR practice questions.
- Responsive interface with clear empty and error states.

## Technology
- Backend: Java 21, Spring Boot 3.3, Spring Web, Spring Data JPA, H2.
- Frontend: React 18, Vite, plain CSS.
- Tests: JUnit 5, Spring Boot Test.

## Requirements
- Java 21+
- Maven 3.9+ (or use a Maven wrapper generated locally)
- Node.js 22+ and npm

## Run locally

### 1. Start the backend
```bash
cd backend
mvn spring-boot:run
```
The API starts at `http://localhost:8080/api`. H2 data is stored in a local file under `./data`; the H2 console is available at `/h2-console` during development.

### 2. Start the frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL printed in the terminal (normally `http://localhost:5173`).

### 3. Run tests and build
```bash
cd backend
mvn test
mvn package
```
In another terminal:
```bash
cd frontend
npm install
npm run build
```

## API overview
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/jobs` | List tracked applications |
| POST | `/api/jobs` | Create an application |
| PUT | `/api/jobs/{id}` | Update an application |
| DELETE | `/api/jobs/{id}` | Delete an application |
| GET | `/api/dashboard` | Dashboard summary |
| POST | `/api/analyze/resume` | Analyze pasted resume text |
| POST | `/api/analyze/match` | Match resume text against a job description |
| GET | `/api/interview/questions?category=Java` | Get practice questions |

## Data and privacy
This MVP uses a local H2 database. Resume analysis is rule-based and runs in the backend; resume text is not sent to an external AI service. Use sample text while demonstrating the project. Do not upload another person's resume or confidential information.

## Project lifecycle
See `docs/` for the eight-stage challenge record, test plan, review checklist, and evidence-pack notes.

## Roadmap
- Add opt-in account authentication.
- Add PostgreSQL/MySQL deployment profile and migrations.
- Add calendar reminders and export.
- Add optional LLM provider integration using server-side environment variables only.
- Add accessibility and end-to-end browser tests.

## License
MIT — see `LICENSE`.
