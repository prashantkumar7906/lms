import type { ApiResponse, AuthSession } from '../types/api';

const COURSES_DATA = [
  {
    id: 'CRS_01',
    title: 'Python Programming Masterclass',
    slug: 'python-programming',
    code: 'MCA301',
    description: 'Complete foundation in modern Python syntax, functional programming, object-oriented principles, decorators, and system architecture.',
    shortDescription: 'Master Python 3 from basics to advanced OOP and asynchronous workflows.',
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80',
    category: 'Computer Science',
    difficulty: 'Intermediate',
    duration: '45 Hours',
    status: 'PUBLISHED',
    enrolledStudentsCount: 148,
    totalLessons: 25,
    modules: [
      {
        id: 'MOD_01',
        title: 'Unit 1: Python Fundamentals & Data Types',
        description: 'Variables, memory references, control flow, loops, and list comprehensions.',
        position: 1,
        lessons: [
          { id: 'LES_01', title: 'Introduction to Python & Runtime Environment', slug: 'intro-to-python', contentType: 'TEXT', duration: '25 mins', position: 1, completed: true },
          { id: 'LES_02', title: 'Variables, Primitive Types & Memory Models', slug: 'variables-memory', contentType: 'TEXT', duration: '35 mins', position: 2, completed: true },
          { id: 'LES_03', title: 'Conditional Logic & Pattern Matching', slug: 'conditionals-match', contentType: 'CODE', duration: '30 mins', position: 3, completed: true },
          { id: 'LES_04', title: 'Iterators, Generators & Loop Constructs', slug: 'loops-iterators', contentType: 'TEXT', duration: '40 mins', position: 4, completed: true },
          { id: 'LES_05', title: 'List Comprehensions & Set Filtering', slug: 'comprehensions', contentType: 'CODE', duration: '35 mins', position: 5, completed: true },
        ],
      },
      {
        id: 'MOD_02',
        title: 'Unit 2: Data Structures & Collections',
        description: 'Dictionaries, sets, tuples, collections module, and immutable patterns.',
        position: 2,
        lessons: [
          { id: 'LES_06', title: 'Lists, Slices & Memory Allocation', slug: 'lists-slices', contentType: 'CODE', duration: '40 mins', position: 1, completed: true },
          { id: 'LES_07', title: 'Dictionaries, Hash Maps & Collisions', slug: 'dictionaries-hashing', contentType: 'TEXT', duration: '45 mins', position: 2, completed: true },
          { id: 'LES_08', title: 'Tuples, NamedTuples & Immutability', slug: 'tuples-immutability', contentType: 'TEXT', duration: '30 mins', position: 3, completed: true },
          { id: 'LES_09', title: 'Set Algebra & Fast Membership Testing', slug: 'set-algebra', contentType: 'CODE', duration: '30 mins', position: 4, completed: true },
          { id: 'LES_10', title: 'Collections Module (Counter, DefaultDict, Deque)', slug: 'collections-module', contentType: 'CODE', duration: '45 mins', position: 5, completed: true },
        ],
      },
      {
        id: 'MOD_03',
        title: 'Unit 3: Functions, Scope & Closures',
        description: 'First-class citizens, decorators, *args/**kwargs, and generator pipelines.',
        position: 3,
        lessons: [
          { id: 'LES_11', title: 'Defining Functions, Parameters & Packing', slug: 'defining-functions', contentType: 'CODE', duration: '40 mins', position: 1, completed: true },
          { id: 'LES_12', title: 'Scope, LEGB Rule & Global/Nonlocal Keywords', slug: 'scope-legb', contentType: 'TEXT', duration: '35 mins', position: 2, completed: true },
          { id: 'LES_13', title: 'Higher-Order Functions & Lambda Expressions', slug: 'higher-order-lambdas', contentType: 'CODE', duration: '35 mins', position: 3, completed: true },
          { id: 'LES_14', title: 'Closures & Function Factories', slug: 'closures-factories', contentType: 'CODE', duration: '45 mins', position: 4, completed: true },
          { id: 'LES_15', title: 'Writing Custom Decorators & Stacking', slug: 'custom-decorators', contentType: 'CODE', duration: '50 mins', position: 5, completed: true },
          { id: 'LES_16', title: 'Generator Functions & Yield Pipelines', slug: 'generators-yield', contentType: 'CODE', duration: '45 mins', position: 6, completed: true },
        ],
      },
      {
        id: 'MOD_04',
        title: 'Unit 4: Object-Oriented Architecture',
        description: 'Dunder methods, metaclasses, abstract base classes, and polymorphism.',
        position: 4,
        lessons: [
          { id: 'LES_17', title: 'Classes, Instances & Initializer Methods', slug: 'classes-instances', contentType: 'CODE', duration: '45 mins', position: 1, completed: true },
          { id: 'LES_18', title: 'Encapsulation & Property Decorators', slug: 'properties-encapsulation', contentType: 'CODE', duration: '40 mins', position: 2, completed: true },
          { id: 'LES_19', title: 'Inheritance & Method Resolution Order (MRO)', slug: 'inheritance-mro', contentType: 'TEXT', duration: '50 mins', position: 3, completed: false },
          { id: 'LES_20', title: 'Polymorphism & Duck Typing Protocols', slug: 'polymorphism-protocols', contentType: 'CODE', duration: '40 mins', position: 4, completed: false },
          { id: 'LES_21', title: 'Special Magic / Dunder Methods', slug: 'dunder-methods', contentType: 'CODE', duration: '55 mins', position: 5, completed: false },
          { id: 'LES_22', title: 'Context Managers & Resource Cleanup', slug: 'context-managers', contentType: 'CODE', duration: '45 mins', position: 6, completed: false },
          { id: 'LES_23', title: 'Metaclasses & Class Creation Mechanics', slug: 'metaclasses', contentType: 'TEXT', duration: '50 mins', position: 7, completed: false },
          { id: 'LES_24', title: 'Modern Python Typing & Static Verification', slug: 'typing-mypy', contentType: 'CODE', duration: '40 mins', position: 8, completed: false },
          { id: 'LES_25', title: 'Capstone Architecture Project', slug: 'capstone-project', contentType: 'DOCUMENT', duration: '60 mins', position: 9, completed: false },
        ],
      },
    ],
  },
  {
    id: 'CRS_02',
    title: 'Data Structures & Algorithms',
    slug: 'data-structures-algorithms',
    code: 'MCA302',
    description: 'In-depth analysis of arrays, linked lists, binary search trees, graph algorithms, and computational complexity.',
    shortDescription: 'Core DSA concepts with comprehensive problem-solving techniques.',
    thumbnail: 'https://images.unsplash.com/photo-1516116211227-bbc13c6b24d7?w=800&q=80',
    category: 'Computer Science',
    difficulty: 'Advanced',
    duration: '60 Hours',
    status: 'PUBLISHED',
    enrolledStudentsCount: 132,
    totalLessons: 28,
  },
  {
    id: 'CRS_03',
    title: 'Object-Oriented Programming',
    slug: 'object-oriented-programming',
    code: 'MCA303',
    description: 'Master design patterns, abstraction, encapsulation, polymorphic architectures, and clean code principles.',
    shortDescription: 'Design robust architectures using proven OOP patterns.',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    category: 'Software Engineering',
    difficulty: 'Intermediate',
    duration: '40 Hours',
    status: 'PUBLISHED',
    enrolledStudentsCount: 120,
    totalLessons: 20,
  },
  {
    id: 'CRS_04',
    title: 'Database Management Systems',
    slug: 'database-management-systems',
    code: 'MCA304',
    description: 'Relational database theory, ANSI SQL, Boyce-Codd Normal Form, indexing strategies, and transaction ACID isolation.',
    shortDescription: 'Deep dive into relational modeling, SQL optimization, and query plans.',
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80',
    category: 'Database Systems',
    difficulty: 'Intermediate',
    duration: '42 Hours',
    status: 'PUBLISHED',
    enrolledStudentsCount: 115,
    totalLessons: 22,
  },
  {
    id: 'CRS_05',
    title: 'Computer Networks & Protocols',
    slug: 'computer-networks-protocols',
    code: 'MCA306',
    description: 'OSI reference model, TCP/IP stack, socket programming, routing protocols, TLS/SSL cryptography.',
    shortDescription: 'Understand how the internet functions at the packet and protocol level.',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    category: 'Networking',
    difficulty: 'Intermediate',
    duration: '38 Hours',
    status: 'PUBLISHED',
    enrolledStudentsCount: 110,
    totalLessons: 18,
  },
  {
    id: 'CRS_06',
    title: 'Full-Stack Web Development',
    slug: 'full-stack-web-development',
    code: 'MCA308',
    description: 'Modern frontend engineering with React, TypeScript, state management, REST APIs, Tailwind CSS, and edge deployment.',
    shortDescription: 'Build and deploy scalable full-stack web applications.',
    thumbnail: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800&q=80',
    category: 'Web Development',
    difficulty: 'Intermediate',
    duration: '50 Hours',
    status: 'PUBLISHED',
    enrolledStudentsCount: 95,
    totalLessons: 24,
  },
];

export async function handleCourseRoutes(
  request: Request,
  pathname: string,
  method: string,
  user: AuthSession['user'] | null
): Promise<Response> {
  // ── GET /api/courses ──────────────────────────────────────────────
  if (pathname === '/api/courses' && method === 'GET') {
    return Response.json({ success: true, data: { courses: COURSES_DATA } } as ApiResponse);
  }

  // ── GET /api/courses/:id ──────────────────────────────────────────
  if (pathname.startsWith('/api/courses/') && method === 'GET') {
    const courseId = pathname.replace('/api/courses/', '');
    const course = COURSES_DATA.find(c => c.id === courseId || c.slug === courseId) || COURSES_DATA[0];
    return Response.json({ success: true, data: { course } } as ApiResponse);
  }

  // ── GET /api/lessons/:id ──────────────────────────────────────────
  if (pathname.startsWith('/api/lessons/') && method === 'GET') {
    const lessonId = pathname.replace('/api/lessons/', '');
    return Response.json({
      success: true,
      data: {
        lesson: {
          id: lessonId,
          title: 'Inheritance & Method Resolution Order (MRO)',
          moduleTitle: 'Unit 4: Object-Oriented Architecture',
          courseTitle: 'Python Programming Masterclass',
          courseId: 'CRS_01',
          duration: '50 mins',
          contentType: 'CODE',
          content: `# Inheritance & Method Resolution Order (MRO)

Python uses the **C3 Linearization algorithm** to determine class search order for methods.

\`\`\`python
class BaseA:
    def execute(self):
        print("Executing BaseA")

class BaseB:
    def execute(self):
        print("Executing BaseB")

class Derived(BaseA, BaseB):
    pass

d = Derived()
d.execute() # Calls BaseA.execute()
print(Derived.__mro__)
\`\`\`
`,
          codeSnippet: `class CacheEngine:
    def __init__(self, ttl: int = 3600):
        self.store = {}
        self.ttl = ttl

    def set(self, key: str, value: any):
        self.store[key] = value

    def get(self, key: str):
        return self.store.get(key)
`,
        },
      },
    } as ApiResponse);
  }

  return Response.json({ success: false, error: { code: 'NOT_FOUND', message: 'Course route not found.' } }, { status: 404 });
}
