# NEXORA LMS — REST API Reference

All requests and responses follow standard JSON serialization and consistent envelope formatting.

## Response Envelope Standard

### Success Response (`200 OK`, `201 Created`)
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response (`400`, `401`, `403`, `404`, `500`)
```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Authentication session token required."
  }
}
```

---

## 1. Authentication Endpoints

### `POST /api/auth/login`
Authenticates user credentials and returns session token.
* **Request**:
  ```json
  {
    "email": "student@eduflow.com",
    "password": "password"
  }
  ```
* **Response**:
  ```json
  {
    "success": true,
    "data": {
      "token": "nexora_session_student_USR_STU_01",
      "user": {
        "id": "USR_STU_01",
        "name": "Prashant Kumar",
        "email": "student@eduflow.com",
        "role": "STUDENT",
        "studentId": "STU-2024-8841",
        "department": "Computer Science & Engineering",
        "semester": 3,
        "status": "ACTIVE"
      }
    }
  }
  ```

### `GET /api/auth/me`
Retrieves currently authenticated session user profile. Requires `Authorization: Bearer <token>`.

### `POST /api/auth/logout`
Destroys active session.

---

## 2. Courses & Syllabus Endpoints

### `GET /api/courses`
Returns list of all published academic curriculums.

### `GET /api/courses/:idOrSlug`
Returns detailed course information, modules, and lesson outline.

### `GET /api/lessons/:lessonId`
Returns complete lesson markdown/code content for the distraction-free learning interface.

---

## 3. Student Progress & Telemetry

### `GET /api/student/progress`
Returns dynamic mathematical progress metrics calculated by `ProgressEngine`.
* **Response**:
  ```json
  {
    "success": true,
    "data": {
      "overallProgress": 72,
      "completedLessonsCount": 18,
      "totalLessonsCount": 25,
      "activeCoursesCount": 6,
      "completedCoursesCount": 1,
      "totalLearningHours": 42,
      "streakDays": 7,
      "courseBreakdown": [ ... ],
      "subjectProficiency": [ ... ]
    }
  }
  ```

### `POST /api/student/progress/lesson`
Marks a specific lesson as completed and recalculates telemetry.

---

## 4. Assignments & Submissions

### `GET /api/assignments`
Returns enrolled assignments with due dates and submission status.

### `POST /api/assignments/submit`
Submits student work with optional code text and artifact URI.

### `GET /api/admin/assignments`
*(Requires ADMIN role)* Returns the assignment grading review queue.

### `POST /api/admin/assignments/grade`
*(Requires ADMIN role)* Submits score and qualitative instructor feedback.

---

## 5. Assessments & Quiz Swiftness Arena

### `GET /api/assessments`
Returns active assessments with passing criteria and attempt limits.

### `GET /api/assessments/:id/questions`
Returns question prompt list with multiple choice options.

### `POST /api/assessments/:id/attempt`
Scores submitted answers and computes speed bonus XP based on duration.

### `GET /api/assessments/:id/leaderboard`
Returns live cohort ranking with accuracy and speed badges.

---

## 6. Admin Management & Analytics

### `GET /api/admin/students`
*(Requires ADMIN role)* Returns student cohort directory with progress, scores, and status filters.

### `GET /api/admin/analytics/overview`
*(Requires ADMIN role)* Returns executive telemetry, engagement time series, course averages, and donut breakdowns.

### `GET /api/admin/audit-logs`
*(Requires ADMIN role)* Returns immutable institutional audit trail logs.
