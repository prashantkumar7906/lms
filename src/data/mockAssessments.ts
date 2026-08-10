// ── Mock Assessments Data ─────────────────────────────────────────────
export type AssessmentStatus = 'upcoming' | 'in_progress' | 'completed' | 'missed';

export interface Assessment {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  courseCode: string;
  totalQuestions: number;
  duration: number; // minutes
  passingScore: number;
  status: AssessmentStatus;
  score?: number;
  dueDate?: string;
  completedDate?: string;
  attempts: number;
  maxAttempts: number;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export const ASSESSMENTS: Assessment[] = [
  {
    id: 'as-001',
    title: 'Python Fundamentals',
    courseId: 'c-001',
    courseName: 'Python Programming',
    courseCode: 'MCA301',
    totalQuestions: 20,
    duration: 30,
    passingScore: 60,
    status: 'completed',
    score: 84,
    completedDate: '2026-07-28',
    attempts: 1,
    maxAttempts: 2,
    questions: [
      {
        id: 'q-001',
        text: 'Which of the following is the correct way to create a variable in Python?',
        options: ['var x = 5', 'int x = 5', 'x = 5', 'declare x = 5'],
        correctIndex: 2,
        explanation: 'Python uses dynamic typing. Variables are created by direct assignment without type declarations.',
      },
      {
        id: 'q-002',
        text: 'What is the output of print(type(3.14))?',
        options: ["<class 'int'>", "<class 'float'>", "<class 'double'>", "<class 'number'>"],
        correctIndex: 1,
        explanation: '3.14 is a floating-point number, so type() returns <class "float">.',
      },
      {
        id: 'q-003',
        text: 'Which operator is used for exponentiation in Python?',
        options: ['^', '**', 'pow()', 'exp()'],
        correctIndex: 1,
        explanation: 'Python uses ** for exponentiation. e.g., 2**3 = 8.',
      },
      {
        id: 'q-004',
        text: 'What does the len() function return?',
        options: ['The type of an object', 'The number of items in an object', 'The memory size of an object', 'The maximum value in a list'],
        correctIndex: 1,
        explanation: 'len() returns the number of items in a sequence or collection.',
      },
      {
        id: 'q-005',
        text: 'Which of the following is a mutable data type in Python?',
        options: ['tuple', 'string', 'list', 'int'],
        correctIndex: 2,
        explanation: 'Lists are mutable — you can change, add or remove items after creation. Tuples and strings are immutable.',
      },
    ],
  },
  {
    id: 'as-002',
    title: 'Control Structures Quiz',
    courseId: 'c-001',
    courseName: 'Python Programming',
    courseCode: 'MCA301',
    totalQuestions: 25,
    duration: 35,
    passingScore: 60,
    status: 'upcoming',
    dueDate: '2026-08-14',
    attempts: 0,
    maxAttempts: 2,
    questions: [
      {
        id: 'q-006',
        text: 'What is the output of the following code?\nfor i in range(3):\n    print(i)',
        options: ['0 1 2', '1 2 3', '0 1 2 3', 'Error'],
        correctIndex: 0,
        explanation: 'range(3) generates 0, 1, 2 — three values starting from 0, not including 3.',
      },
      {
        id: 'q-007',
        text: 'Which keyword is used to exit a loop prematurely?',
        options: ['exit', 'stop', 'break', 'return'],
        correctIndex: 2,
        explanation: 'break immediately terminates the innermost loop.',
      },
      {
        id: 'q-008',
        text: 'What does the continue statement do?',
        options: [
          'Exits the loop',
          'Skips the rest of the current iteration and moves to the next',
          'Continues to the next function',
          'Does nothing',
        ],
        correctIndex: 1,
        explanation: 'continue skips the remaining code in the current loop iteration and goes back to the loop condition.',
      },
      {
        id: 'q-009',
        text: 'What is the output of: print(5 > 3 and 2 < 4)?',
        options: ['True', 'False', 'Error', 'None'],
        correctIndex: 0,
        explanation: 'Both conditions are True, and True AND True = True.',
      },
      {
        id: 'q-010',
        text: 'How many times will the following loop execute?\ni = 0\nwhile i < 5:\n    i += 2',
        options: ['3', '5', '2', 'Infinite'],
        correctIndex: 0,
        explanation: 'i goes 0→2→4→6 (exits when i>=5), so the loop body runs 3 times.',
      },
    ],
  },
  {
    id: 'as-003',
    title: 'Trees & Graphs Assessment',
    courseId: 'c-002',
    courseName: 'Data Structures & Algorithms',
    courseCode: 'MCA302',
    totalQuestions: 30,
    duration: 45,
    passingScore: 65,
    status: 'completed',
    score: 76,
    completedDate: '2026-08-02',
    attempts: 1,
    maxAttempts: 2,
    questions: [],
  },
  {
    id: 'as-004',
    title: 'OOP Principles Quiz',
    courseId: 'c-003',
    courseName: 'Object-Oriented Programming',
    courseCode: 'MCA303',
    totalQuestions: 20,
    duration: 30,
    passingScore: 60,
    status: 'completed',
    score: 91,
    completedDate: '2026-08-05',
    attempts: 1,
    maxAttempts: 2,
    questions: [],
  },
  {
    id: 'as-005',
    title: 'SQL & Normalization Test',
    courseId: 'c-004',
    courseName: 'Database Management Systems',
    courseCode: 'MCA304',
    totalQuestions: 25,
    duration: 40,
    passingScore: 60,
    status: 'upcoming',
    dueDate: '2026-08-18',
    attempts: 0,
    maxAttempts: 3,
    questions: [],
  },
];
