# UniVerse LMS

Responsive UniVerse LMS web client for students, Doctor/TA users, and administrators. It includes preview data for screens not yet connected to an API, plus typed live-data adapters for the academic modules and student portal.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
cd ~/Desktop/lms
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production bundle with `npm run build`; verify TypeScript with `npm run typecheck`; preview it with `npm run preview`.

## Demo accounts

All demo accounts use `universe123`.

| Role | Email |
| --- | --- |
| Student | `sarah.ahmed@universe.edu` |
| Doctor / TA | `dr.morgan@universe.edu` |
| Administrator | `admin@universe.edu` |

Authentication and permissions are mock-only for the browser preview. Do not use these credentials for real accounts. Production authorization must be enforced by the API through the approved role/permission mapping.

## Current interface

- Role-select sign-in with student, Doctor/TA, and administrator themes. A saved Black theme applies to both the workspace and sign-in screen.
- Shared top navigation for Dashboard, role-appropriate Portal, Calendar, and My Schedule across Student, Doctor/TA, and Admin workspaces. Detailed work areas remain in the left navigation; all course shortcuts are in the right-side Courses drawer.
- Student dashboard presents full-width Courses, Upcoming assignments, and warning-only sections, each with controls to reorder the sections. Attendance is shown per course with attended, missed, and rate values instead of a cross-course total.
- Student portal includes semester course-result and exam-schedule panels plus the course-registration entry point. Grade components follow the approved lab/no-lab weighting; totals are derived and GPA mapping follows the applicable bylaw. The model does not show seat assignments.
- Student course registration has a one-week window configured by an administrator, auto-closes after seven days, and sends requests into an admin approval queue. The current window and requests are browser-local preview data; server integration should use Semester_ID and section selection before allowing real enrollment.
- My Schedule provides a selectable Sunday–Saturday week view with previous/next week navigation. Timetable and room data are illustrative preview data.
- Lecture, section, and lab materials are grouped into expandable teaching weeks. Each course workspace includes a Scanning Attendance section with a clear mobile-app-only notice; the website does not request camera access or scan QR codes.
- Doctor/TA views for courses, groups, materials, grading, attendance, exams, announcements, requests, messages, and calendar.
- Admin views for semester setup, departments/bylaws, global course catalog and study plans, sections, registration, timetables, exams, semester fees, requests, gate logs, notifications, access control, and reports.
- Academic modules and the student portal load from typed API adapters when configured; without the API they show empty states instead of invented university records, policy thresholds, or fee amounts.
- Other prototype screens remain clearly marked sample data until their page components are connected to the relevant API adapter.
- Responsive layouts, focus-visible controls, accessible labels, and feedback states.
- Persisted Light/Black appearance setting, a one-click theme control, sharper contrast, and reduced-motion-aware page transitions.
- Assignment hand-in flow with an animated paper-to-basket effect, one optional attachment, and a note to the instructor. In preview mode, submitted state is saved locally; files are not uploaded or persisted until the API is connected.

## Architecture and integration

- `src/main.jsx`: app shell, shared top navigation, course drawer, role-specific pages and registration approval preview.
- Registration period dates and sample registration requests use local browser storage for this prototype only. Replace this with server-controlled opening/closing dates, active Semester_ID and section-aware registration validation.
- `src/services.js`: replaceable mock authentication and sample data adapter for the existing visual prototype.
- `src/platform/models.ts`: typed contracts for approved academic-domain records. Semester-linked financial records use `Semester_ID`.
- `src/platform/api.ts`: typed REST client boundary for an ASP.NET Core API; the browser never connects directly to SQL Server. Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` when a compatible API exists. Do not commit `.env.local`; `.gitignore` excludes local environment files.
- `src/platform/services.ts`: typed API adapters for sign-in/session restore/sign-out, permissions, semesters, courses, study plans, sections, registration, assignments/submissions, timetable, attendance, grades, exams, fees/invoices, requests, and notifications. The adapters define the frontend/backend boundary; UI pages still need to be connected to each live endpoint as the backend is built.
- `src/platform/permissions.ts`: demo mirror of Role_Permissions, for interface visibility only. The API remains authoritative.
- `src/PlatformModulePage.tsx`: domain module previews, business rules, and API-not-connected/empty states.
- `src/styles.css`: responsive components and the agreed student palette (`#795547`, `#5B4036`, `#F2ECE4`, `#FAF8F5`, `#FFFFFF`), with orange/white Doctor/TA and black/gray/white Admin themes.

## Backend and database handoff

The frontend is not a production LMS backend. The planned integration is a React/TypeScript web client calling REST endpoints in an ASP.NET Core/C# modular monolith, backed by Entity Framework and SQL Server `UniverseDB`; a Flutter mobile client can use the same API. Implement business validation, authorization, transactions, uploads, and audit logging on the server.

Use the approved 37-table baseline and business rules. In particular:

- `Semester_ID` is the key for semester-based fee rates and other semester transactions; do not key fees by academic year.
- Preserve the shared global `Courses` catalog; curriculum placement belongs in `Study_Plan`.
- Do not add `Student_Section`, `Academic_Progression_Rules`, `Exam_Halls`, or `Exam_Hall_Students`.
- Keep attendance verification, grade weights, retake/grade-improvement rules, invoice calculation, request review, notification recipients, and role permission checks on the API using the approved model.
- Do not insert real department names, fee prices, warning thresholds, or grade boundaries until the university supplies the approved values.

.NET and Flutter toolchains are not part of this web-only project. Implement and configure those services separately before connecting `VITE_API_BASE_URL`.

### Proposed REST contract

The typed adapters assume a versioned `/api/v1` prefix. Implement matching ASP.NET Core endpoints (or update the adapter paths together with the API) for:

- `GET /academic-semesters`, `GET /courses`, `GET /study-plans?semesterId=…`, and `GET /sections?semesterId=…`
- `GET /departments`, `GET /bylaws`, `GET /roles`, `GET /permissions`, and `GET /role-permissions`
- `GET|POST /student-enrollments`, with registration validation and attempt history enforced server-side
- `GET /assignments?semesterId=…` and `POST /assignments/{assignmentId}/submissions` (`multipart/form-data`, one optional attachment)
- `GET|POST /timetable`, `GET /attendance`, `GET /attendance/sessions`, `POST /attendance/sessions/{sessionId}/check-ins`, `PATCH /attendance/sessions/{sessionId}/records/{studentId}`, and `GET|PUT /grades`
- `GET /exam-schedule?semesterId=…`, `GET /finance/fee-structures?semesterId=…`, and `GET /student-invoices?semesterId=…`
- `GET|POST /student-requests`, `PATCH /student-requests/{requestId}/review`, `GET|POST /notifications`, `PATCH /notification-recipients/{recipientId}/read`, `GET /gates/access-logs`, and `GET /me/permissions`

The auth contract also includes `POST /auth/login` (returns the signed-in user and sets a secure, HttpOnly session cookie), `GET /auth/session`, and `POST /auth/logout`. These paths are frontend integration contracts, not a claim that the server already exists. When adding the backend, define/confirm its OpenAPI document, map DTOs to the approved relational schema, and update the adapters and this contract together. API endpoints must derive the acting user from the authenticated session/token; never trust a client-supplied role or student ID for authorization. For a separate API host, configure CORS for the deployed frontend origin, allow credentials, and use secure same-site cookie settings appropriate to that deployment.
