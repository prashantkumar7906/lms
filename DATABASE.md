# NEXORA LMS — Relational Database Schema & Data Dictionary

## 1. Entity-Relationship Overview

```text
┌──────────────┐         ┌────────────────────┐         ┌─────────────┐
│    users     │<───────┤ course_enrollments ├────────>│   courses   │
│ (STU / ADM)  │         └────────────────────┘         └──────┬──────┘
└──────┬───────┘                                               │
       │                                                       ▼
       │         ┌────────────────────┐                 ┌─────────────┐
       ├────────>│  lesson_progress   ├────────────────>│course_modules│
       │         └────────────────────┘                 └──────┬──────┘
       │                                                       │
       │         ┌────────────────────┐                        ▼
       ├────────>│assignment_submiss. ├────────>┌──────────┐ ┌───────┐
       │         └────────────────────┘         │assignments│ │lessons│
       │                                        └──────────┘ └───────┘
       │         ┌────────────────────┐
       ├────────>│assessment_attempts ├────────>┌───────────┐ ┌────────────────┐
       │         └────────────────────┘         │assessments├>│assessment_quest│
       │                                        └───────────┘ └───────┬────────┘
       │                                                              │
       │         ┌────────────────────┐                               ▼
       ├────────>│   notifications    │                      ┌─────────────────┐
       │         └────────────────────┘                      │assessment_option│
       │                                                     └─────────────────┘
       │         ┌────────────────────┐
       └────────>│    audit_logs      │
                 └────────────────────┘
```

---

## 2. Table Specifications

### 1. `users`
Stores student, faculty, and administrative profiles with role-based access levels.
* `id` (TEXT, PK): Unique identifier (e.g. `USR_STU_01`, `USR_ADM_01`).
* `name` (TEXT): Full legal name.
* `email` (TEXT, UNIQUE): Login email address.
* `password_hash` (TEXT): Cryptographic hash.
* `role` (TEXT): Role constraint (`STUDENT`, `ADMIN`, `FACULTY`, `SUPER_ADMIN`).
* `student_id` (TEXT): Academic identification number (e.g. `STU-2024-8841`).
* `department` (TEXT): Academic department.
* `semester` (INTEGER): Current academic semester.
* `avatar_url` (TEXT): Profile photo URI.
* `status` (TEXT): Account status (`ACTIVE`, `INACTIVE`, `AT_RISK`).

### 2. `courses`
Academic curriculums published within the institution.
* `id` (TEXT, PK): Unique course ID (`CRS_01`).
* `title` (TEXT): Full course title.
* `slug` (TEXT, UNIQUE): SEO and routing slug (`python-programming`).
* `code` (TEXT): Course code (`MCA301`).
* `description` (TEXT): Detailed course description.
* `short_description` (TEXT): Summary subtitle.
* `thumbnail` (TEXT): Cover banner image URI.
* `category` (TEXT): Academic category (`Computer Science`, `Networking`).
* `difficulty` (TEXT): `Beginner`, `Intermediate`, `Advanced`.
* `duration` (TEXT): Total estimated study hours.
* `status` (TEXT): `DRAFT`, `PUBLISHED`, `ARCHIVED`.
* `created_by` (TEXT, FK -> users.id).

### 3. `course_enrollments`
Tracks student cohort registrations and overall completion status.
* `id` (TEXT, PK): Enrollment ID.
* `student_id` (TEXT, FK -> users.id).
* `course_id` (TEXT, FK -> courses.id).
* `enrolled_at` (TEXT): ISO timestamp.
* `completed_at` (TEXT): ISO timestamp upon 100% completion.
* `status` (TEXT): `ACTIVE`, `COMPLETED`, `DROPPED`.

### 4. `course_modules`
Syllabus units dividing courses into sequential learning milestones.
* `id` (TEXT, PK): Module ID (`MOD_01`).
* `course_id` (TEXT, FK -> courses.id).
* `title` (TEXT): Module name (e.g. `Unit 1: Python Fundamentals`).
* `description` (TEXT): Module summary.
* `position` (INTEGER): Sequential order.

### 5. `lessons`
Granular units of study with mixed content formats.
* `id` (TEXT, PK): Lesson ID (`LES_01`).
* `module_id` (TEXT, FK -> course_modules.id).
* `title` (TEXT): Lesson title.
* `slug` (TEXT): URL-friendly slug.
* `content` (TEXT): Full Markdown/HTML course notes.
* `content_type` (TEXT): `TEXT`, `VIDEO`, `CODE`, `DOCUMENT`, `MIXED`.
* `duration` (TEXT): Estimated reading/exercise duration.
* `position` (INTEGER): Sequential order.
* `status` (TEXT): `DRAFT`, `PUBLISHED`, `ARCHIVED`.

### 6. `lesson_progress`
Granular study telemetry powering real-time student progress calculation.
* `id` (TEXT, PK): Progress record ID.
* `student_id` (TEXT, FK -> users.id).
* `lesson_id` (TEXT, FK -> lessons.id).
* `started_at` (TEXT): Initial access timestamp.
* `completed_at` (TEXT): Completion timestamp.
* `progress_percentage` (INTEGER): Progress percentage (0 - 100).
* `last_accessed_at` (TEXT): Last study interaction timestamp.

### 7. `assignments` & `assignment_submissions`
Homework assignments, coding projects, and qualitative grading queues.
* `assignments`: `id`, `course_id`, `module_id`, `title`, `description`, `instructions`, `due_date`, `max_score`, `status`, `created_by`.
* `assignment_submissions`: `id`, `assignment_id`, `student_id`, `submission_text`, `file_url`, `submitted_at`, `score`, `feedback`, `status` (`NOT_STARTED`, `IN_PROGRESS`, `SUBMITTED`, `GRADED`, `LATE`), `graded_at`, `graded_by`.

### 8. `assessments`, `questions`, `options`, `attempts`
Interactive timed quiz arena with live swiftness calculation and leaderboard rankings.
* `assessments`: `id`, `course_id`, `title`, `description`, `duration_minutes`, `passing_percentage`, `max_attempts`, `status`.
* `assessment_questions`: `id`, `assessment_id`, `question`, `question_type`, `points`, `position`, `explanation`.
* `assessment_options`: `id`, `question_id`, `option_text`, `is_correct`, `position`.
* `assessment_attempts`: `id`, `assessment_id`, `student_id`, `started_at`, `submitted_at`, `score`, `percentage`, `status`, `speed_seconds`, `streak_count`, `total_xp`.

### 9. `notifications`, `audit_logs`, `resources`
* `notifications`: `id`, `user_id`, `title`, `message`, `type` (`ASSIGNMENT`, `ASSESSMENT`, `COURSE`, `SYSTEM`, `ACHIEVEMENT`), `read_at`, `created_at`.
* `audit_logs`: `id`, `user_id`, `action`, `entity_type`, `entity_id`, `metadata`, `timestamp`.
* `resources`: `id`, `course_id`, `title`, `file_url`, `file_type`, `file_size`, `category`, `created_at`.
