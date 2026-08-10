// ── Mock Courses Data ─────────────────────────────────────────────────
export interface Course {
  id: string;
  title: string;
  code: string;
  category: string;
  description: string;
  instructor: string;
  instructorTitle: string;
  totalLessons: number;
  completedLessons: number;
  totalHours: number;
  assignments: number;
  assessments: number;
  progress: number;
  status: 'active' | 'completed' | 'upcoming';
  color: string;
  icon: string;
  enrolledStudents: number;
  rating: number;
  lastAccessed?: string;
  currentUnit?: string;
  currentLesson?: string;
  units: Unit[];
}

export interface Unit {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'reading' | 'code' | 'assignment' | 'assessment';
  duration: string;
  completed: boolean;
  content?: LessonContent;
}

export interface LessonContent {
  heading: string;
  body: string;
  codeExample?: string;
  language?: string;
}

export const COURSES: Course[] = [
  {
    id: 'c-001',
    title: 'Python Programming',
    code: 'MCA301',
    category: 'Programming',
    description: 'Master Python from fundamentals to advanced programming paradigms including OOP, decorators, generators, and modern Pythonic practices.',
    instructor: 'Prof. Rajesh Menon',
    instructorTitle: 'Associate Professor, CS',
    totalLessons: 36,
    completedLessons: 25,
    totalHours: 42,
    assignments: 12,
    assessments: 8,
    progress: 72,
    status: 'active',
    color: '#3b82f6',
    icon: '🐍',
    enrolledStudents: 48,
    rating: 4.8,
    lastAccessed: '2 hours ago',
    currentUnit: 'Unit 3 · Functions & Scope',
    currentLesson: 'For Loops & Iteration',
    units: [
      {
        id: 'u1', title: 'Unit 1: Python Fundamentals',
        lessons: [
          { id: 'l-001', title: 'Introduction to Python', type: 'video', duration: '18 min', completed: true },
          { id: 'l-002', title: 'Variables & Data Types', type: 'reading', duration: '12 min', completed: true },
          { id: 'l-003', title: 'Operators & Expressions', type: 'code', duration: '20 min', completed: true },
          { id: 'l-004', title: 'Input & Output', type: 'video', duration: '15 min', completed: true },
          { id: 'l-005', title: 'Unit 1 Quiz', type: 'assessment', duration: '20 min', completed: true },
        ],
      },
      {
        id: 'u2', title: 'Unit 2: Control Flow',
        lessons: [
          { id: 'l-006', title: 'Conditional Statements', type: 'video', duration: '22 min', completed: true },
          { id: 'l-007', title: 'For Loops', type: 'code', duration: '25 min', completed: true, content: {
            heading: 'For Loops in Python',
            body: 'A for loop is used for iterating over a sequence (list, tuple, dictionary, set, or string). Python\'s for loop is more like an iterator method found in other object-oriented programming languages.\n\nThe for loop can iterate over any iterable object. The range() function is commonly used to generate sequences of numbers.',
            codeExample: `# Basic for loop
for i in range(5):
    print(f"Iteration: {i}")

# Iterating over a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(f"Fruit: {fruit}")

# Enumerate for index + value
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")

# List comprehension (Pythonic way)
squares = [x**2 for x in range(10)]
print(squares)  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]`,
            language: 'python',
          }},
          { id: 'l-008', title: 'While Loops', type: 'code', duration: '18 min', completed: true },
          { id: 'l-009', title: 'Nested Loops', type: 'code', duration: '22 min', completed: true },
          { id: 'l-010', title: 'Loop Control: break, continue', type: 'reading', duration: '10 min', completed: true },
          { id: 'l-011', title: 'Assignment: Pattern Printing', type: 'assignment', duration: '45 min', completed: true },
          { id: 'l-012', title: 'Unit 2 Assessment', type: 'assessment', duration: '30 min', completed: true },
        ],
      },
      {
        id: 'u3', title: 'Unit 3: Functions & Scope',
        lessons: [
          { id: 'l-013', title: 'Defining Functions', type: 'video', duration: '20 min', completed: true },
          { id: 'l-014', title: 'Parameters & Arguments', type: 'code', duration: '25 min', completed: true },
          { id: 'l-015', title: 'Return Values', type: 'reading', duration: '12 min', completed: true },
          { id: 'l-016', title: 'Lambda Functions', type: 'code', duration: '18 min', completed: true },
          { id: 'l-017', title: 'Scope & Namespaces', type: 'video', duration: '22 min', completed: false },
          { id: 'l-018', title: 'Decorators', type: 'code', duration: '30 min', completed: false },
          { id: 'l-019', title: 'Assignment: Functional Calculator', type: 'assignment', duration: '60 min', completed: false },
          { id: 'l-020', title: 'Unit 3 Assessment', type: 'assessment', duration: '35 min', completed: false },
        ],
      },
      {
        id: 'u4', title: 'Unit 4: Data Structures',
        lessons: [
          { id: 'l-021', title: 'Lists & Tuples', type: 'video', duration: '28 min', completed: false },
          { id: 'l-022', title: 'Dictionaries & Sets', type: 'code', duration: '25 min', completed: false },
          { id: 'l-023', title: 'Comprehensions', type: 'code', duration: '20 min', completed: false },
          { id: 'l-024', title: 'Assignment: Data Processor', type: 'assignment', duration: '75 min', completed: false },
          { id: 'l-025', title: 'Final Assessment', type: 'assessment', duration: '45 min', completed: false },
        ],
      },
    ],
  },
  {
    id: 'c-002',
    title: 'Data Structures & Algorithms',
    code: 'MCA302',
    category: 'Computer Science',
    description: 'Comprehensive study of fundamental data structures and algorithm design techniques with complexity analysis.',
    instructor: 'Dr. Vikram Singh',
    instructorTitle: 'Professor, CS',
    totalLessons: 40,
    completedLessons: 28,
    totalHours: 52,
    assignments: 14,
    assessments: 10,
    progress: 70,
    status: 'active',
    color: '#7b61ff',
    icon: '🌳',
    enrolledStudents: 52,
    rating: 4.7,
    lastAccessed: '1 day ago',
    currentUnit: 'Unit 4 · Trees & Graphs',
    currentLesson: 'Binary Search Trees',
    units: [],
  },
  {
    id: 'c-003',
    title: 'Object-Oriented Programming',
    code: 'MCA303',
    category: 'Programming',
    description: 'Deep dive into OOP principles: encapsulation, inheritance, polymorphism, and design patterns with Java and Python examples.',
    instructor: 'Prof. Meera Nair',
    instructorTitle: 'Assistant Professor, CS',
    totalLessons: 32,
    completedLessons: 24,
    totalHours: 38,
    assignments: 10,
    assessments: 7,
    progress: 75,
    status: 'active',
    color: '#f5824e',
    icon: '⚙️',
    enrolledStudents: 46,
    rating: 4.6,
    lastAccessed: '3 days ago',
    currentUnit: 'Unit 4 · Design Patterns',
    currentLesson: 'Observer Pattern',
    units: [],
  },
  {
    id: 'c-004',
    title: 'Database Management Systems',
    code: 'MCA304',
    category: 'Databases',
    description: 'Complete DBMS course covering relational models, SQL, normalization, transaction management, and NoSQL databases.',
    instructor: 'Dr. Arun Kapoor',
    instructorTitle: 'Associate Professor, IS',
    totalLessons: 30,
    completedLessons: 22,
    totalHours: 36,
    assignments: 9,
    assessments: 6,
    progress: 73,
    status: 'active',
    color: '#39a841',
    icon: '🗄️',
    enrolledStudents: 50,
    rating: 4.5,
    lastAccessed: '2 days ago',
    currentUnit: 'Unit 3 · Normalization',
    currentLesson: 'Third Normal Form',
    units: [],
  },
  {
    id: 'c-005',
    title: 'Web Development',
    code: 'MCA305',
    category: 'Web',
    description: 'Full-stack web development covering HTML, CSS, JavaScript, React, Node.js, REST APIs, and deployment strategies.',
    instructor: 'Prof. Kavitha Reddy',
    instructorTitle: 'Assistant Professor, IT',
    totalLessons: 45,
    completedLessons: 15,
    totalHours: 60,
    assignments: 15,
    assessments: 8,
    progress: 33,
    status: 'active',
    color: '#3b82f6',
    icon: '🌐',
    enrolledStudents: 55,
    rating: 4.9,
    lastAccessed: '5 days ago',
    currentUnit: 'Unit 2 · CSS Layouts',
    currentLesson: 'Flexbox Deep Dive',
    units: [],
  },
  {
    id: 'c-006',
    title: 'Computer Networks',
    code: 'MCA306',
    category: 'Networking',
    description: 'Network fundamentals covering OSI/TCP-IP models, routing protocols, security, and modern network architectures.',
    instructor: 'Dr. Sanjay Gupta',
    instructorTitle: 'Professor, IT',
    totalLessons: 28,
    completedLessons: 28,
    totalHours: 34,
    assignments: 8,
    assessments: 6,
    progress: 100,
    status: 'completed',
    color: '#22d3ee',
    icon: '🔌',
    enrolledStudents: 44,
    rating: 4.4,
    lastAccessed: '2 weeks ago',
    units: [],
  },
];
