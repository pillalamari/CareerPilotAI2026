# Build with Codex — One-Month Challenge Lifecycle

Project: CareerPilot AI  
Status: Initial project scaffold and MVP implementation prepared. Complete the verification, Codex-session evidence, GitHub publishing, and deployment steps before claiming final completion.

## 1. Understand
**Problem:** Early-career candidates often keep job applications, resume feedback, and interview preparation in disconnected places.  
**Users:** Students and fresh graduates managing their first job search.  
**MVP outcome:** One local workspace for application tracking, resume text feedback, keyword comparison, and interview question practice.  
**Scope boundary:** No automated job scraping, hiring predictions, external resume transmission, or real account credentials in this MVP.

## 2. Plan
- React UI with four workspace views.
- Spring Boot REST API.
- H2 local database for application records.
- Rule-based resume feedback and keyword comparison.
- JUnit tests for analysis logic.
- Documentation, safe sample data, and GitHub workflow.
- Future work: auth, persistent production database, reminders, accessibility and E2E tests.

## 3. Build
Implemented:
- Application CRUD endpoints and status tracking.
- Dashboard summary endpoint.
- Resume analysis endpoint.
- Resume/job-description keyword comparison endpoint.
- Interview question categories.
- React dashboard and forms.
- `AGENTS.md` project guidance.

## 4. Test
Automated tests are included under `backend/src/test`.  
**Do not mark tests as passed until you run `mvn test` locally.**  
Frontend production build should be verified using `npm install && npm run build`.

Manual test checklist:
- [ ] Backend starts and creates local H2 database.
- [ ] Add, list, update, and delete an application.
- [ ] Dashboard counts update after status changes.
- [ ] Empty resume gives a helpful message.
- [ ] Resume analysis detects common skills.
- [ ] Keyword match reports matched and missing terms.
- [ ] Interview category buttons load question sets.
- [ ] Frontend handles backend-offline errors.

## 5. Review
Review checklist:
- [ ] No credentials or personal resume data committed.
- [ ] API validates required company and role fields.
- [ ] UI communicates errors and empty states.
- [ ] Resume analyzer is labelled heuristic, not an ATS or hiring prediction.
- [ ] Confirm all dependencies and build commands.
- [ ] Run a security/dependency review before public release.

## 6. Document
Documentation included:
- `README.md`: setup, features, API, privacy, roadmap.
- `AGENTS.md`: repository-specific agent instructions.
- `docs/CHALLENGE_LIFECYCLE.md`: lifecycle and verification checklist.
- `docs/TEST_PLAN.md`: manual test plan.
- `docs/CODEX_EVIDENCE.md`: evidence capture instructions and truthful evidence template.

## 7. Ship
To ship:
1. Create a new public GitHub repository named `careerpilot-ai`.
2. Push this source code and preserve meaningful commit history.
3. Run backend tests and frontend build.
4. Deploy backend and frontend, configure CORS and persistent database.
5. Add live URL or a tagged runnable release to the submission form.
6. Do not submit a placeholder or untested deployment URL.

## 8. Automate
Suggested next automation:
- GitHub Actions workflow to build/test backend and build frontend on every push and pull request.
- Dependabot for dependency update proposals.
- Optional scheduled reminder workflow only after a user-consented notification provider is selected.
- Optional Codex review on pull requests after reviewing repository permissions and billing/usage implications.

## Actual challenge timeline
Fill these dates from the real workshop and work sessions:
- Workshop attendance date: [enter actual date]
- Challenge start date: [enter actual date]
- Public repository date: [enter actual date]
- Release date: [enter actual date]

## Evidence integrity
This file records project scope and implementation artifacts. It does not claim that Codex executed these steps, that tests passed, or that a deployment exists. Add genuine Codex session evidence and actual test/deployment results before final submission.
