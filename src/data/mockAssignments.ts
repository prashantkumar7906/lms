// ── Mock Assignments Data ─────────────────────────────────────────────
export type AssignmentStatus = 'not_started' | 'in_progress' | 'submitted' | 'graded' | 'late';

export interface Assignment {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  courseCode: string;
  dueDate: string;
  submittedDate?: string;
  status: AssignmentStatus;
  score?: number;
  maxScore: number;
  description: string;
  instructions: string[];
  attachments: Attachment[];
  gradingCriteria: GradingCriteria[];
  estimatedHours: number;
}

export interface Attachment {
  name: string;
  type: 'pdf' | 'docx' | 'zip' | 'txt';
  size: string;
}

export interface GradingCriteria {
  criterion: string;
  weight: number;
}

export const ASSIGNMENTS: Assignment[] = [
  {
    id: 'a-001',
    title: 'Functional Calculator',
    courseId: 'c-001',
    courseName: 'Python Programming',
    courseCode: 'MCA301',
    dueDate: '2026-08-11',
    status: 'in_progress',
    maxScore: 100,
    description: 'Build a fully functional calculator using Python functions. Implement basic arithmetic operations and handle edge cases such as division by zero.',
    instructions: [
      'Create a Python script named calculator.py',
      'Implement add(), subtract(), multiply(), divide() functions',
      'Add input validation and error handling',
      'Write at least 10 test cases',
      'Include a command-line interface',
      'Submit both the .py file and a brief report',
    ],
    attachments: [
      { name: 'assignment_brief.pdf', type: 'pdf', size: '245 KB' },
      { name: 'sample_tests.py', type: 'txt', size: '4.2 KB' },
    ],
    gradingCriteria: [
      { criterion: 'Functionality', weight: 40 },
      { criterion: 'Code Quality', weight: 25 },
      { criterion: 'Error Handling', weight: 20 },
      { criterion: 'Test Coverage', weight: 15 },
    ],
    estimatedHours: 4,
  },
  {
    id: 'a-002',
    title: 'Binary Search Tree Implementation',
    courseId: 'c-002',
    courseName: 'Data Structures & Algorithms',
    courseCode: 'MCA302',
    dueDate: '2026-08-14',
    status: 'not_started',
    maxScore: 100,
    description: 'Implement a complete Binary Search Tree with insert, delete, search, and traversal operations. Analyze the time and space complexity of each operation.',
    instructions: [
      'Implement BST class with all standard operations',
      'Support inorder, preorder, postorder traversal',
      'Handle duplicate values appropriately',
      'Write complexity analysis in a README file',
      'Provide visualization using ASCII art',
    ],
    attachments: [
      { name: 'bst_specification.pdf', type: 'pdf', size: '312 KB' },
    ],
    gradingCriteria: [
      { criterion: 'Correctness', weight: 50 },
      { criterion: 'Complexity Analysis', weight: 25 },
      { criterion: 'Code Structure', weight: 15 },
      { criterion: 'Edge Cases', weight: 10 },
    ],
    estimatedHours: 6,
  },
  {
    id: 'a-003',
    title: 'Design Pattern Implementation',
    courseId: 'c-003',
    courseName: 'Object-Oriented Programming',
    courseCode: 'MCA303',
    dueDate: '2026-08-08',
    submittedDate: '2026-08-07',
    status: 'graded',
    score: 87,
    maxScore: 100,
    description: 'Implement three design patterns (Singleton, Observer, Factory) with real-world use case scenarios.',
    instructions: [
      'Implement Singleton pattern with thread safety',
      'Create Observer pattern for an event system',
      'Build Factory pattern for object creation',
      'Write UML diagrams for each pattern',
      'Document use cases',
    ],
    attachments: [
      { name: 'design_patterns_guide.pdf', type: 'pdf', size: '512 KB' },
      { name: 'uml_templates.docx', type: 'docx', size: '128 KB' },
    ],
    gradingCriteria: [
      { criterion: 'Implementation', weight: 45 },
      { criterion: 'UML Diagrams', weight: 25 },
      { criterion: 'Documentation', weight: 20 },
      { criterion: 'Use Cases', weight: 10 },
    ],
    estimatedHours: 8,
  },
  {
    id: 'a-004',
    title: 'Database Normalization Exercise',
    courseId: 'c-004',
    courseName: 'Database Management Systems',
    courseCode: 'MCA304',
    dueDate: '2026-08-06',
    status: 'late',
    maxScore: 100,
    description: 'Normalize a given un-normalized database schema to 3NF, identifying functional dependencies and decomposing relations.',
    instructions: [
      'Analyze the given unnormalized schema',
      'Identify all functional dependencies',
      'Convert to 1NF, 2NF, and 3NF',
      'Draw ER diagram for final schema',
      'Write SQL scripts for creating normalized tables',
    ],
    attachments: [
      { name: 'raw_schema.pdf', type: 'pdf', size: '198 KB' },
    ],
    gradingCriteria: [
      { criterion: '1NF, 2NF, 3NF Conversion', weight: 60 },
      { criterion: 'ER Diagram', weight: 20 },
      { criterion: 'SQL Scripts', weight: 20 },
    ],
    estimatedHours: 5,
  },
  {
    id: 'a-005',
    title: 'Responsive Landing Page',
    courseId: 'c-005',
    courseName: 'Web Development',
    courseCode: 'MCA305',
    dueDate: '2026-08-20',
    status: 'not_started',
    maxScore: 100,
    description: 'Build a fully responsive landing page for a fictional SaaS product using HTML5, CSS3, and vanilla JavaScript.',
    instructions: [
      'Design a modern landing page with a hero section',
      'Implement responsive layout for mobile, tablet, desktop',
      'Add smooth scroll animations',
      'Include a functional contact form with validation',
      'Achieve 90+ Lighthouse score',
    ],
    attachments: [
      { name: 'design_brief.pdf', type: 'pdf', size: '445 KB' },
      { name: 'assets.zip', type: 'zip', size: '2.1 MB' },
    ],
    gradingCriteria: [
      { criterion: 'Design Quality', weight: 30 },
      { criterion: 'Responsiveness', weight: 30 },
      { criterion: 'Code Quality', weight: 25 },
      { criterion: 'Performance', weight: 15 },
    ],
    estimatedHours: 10,
  },
  {
    id: 'a-006',
    title: 'Network Topology Report',
    courseId: 'c-006',
    courseName: 'Computer Networks',
    courseCode: 'MCA306',
    dueDate: '2026-07-20',
    submittedDate: '2026-07-19',
    status: 'graded',
    score: 92,
    maxScore: 100,
    description: 'Design and analyze a network topology for a mid-sized enterprise with 500 users across 3 floors.',
    instructions: [
      'Design network topology diagram',
      'Specify hardware requirements',
      'Plan IP addressing scheme',
      'Configure VLAN strategy',
      'Document security measures',
    ],
    attachments: [],
    gradingCriteria: [
      { criterion: 'Topology Design', weight: 40 },
      { criterion: 'IP Planning', weight: 25 },
      { criterion: 'Security', weight: 25 },
      { criterion: 'Report Quality', weight: 10 },
    ],
    estimatedHours: 6,
  },
];

// ── Admin: All student assignments ────────────────────────────────────
export const ADMIN_ASSIGNMENTS = [
  { studentName: 'Prashant Kumar', studentId: 'STU001', assignment: 'Functional Calculator', course: 'Python Programming', submitted: '2026-08-10', status: 'submitted', score: null },
  { studentName: 'Aman Sharma', studentId: 'STU002', assignment: 'BST Implementation', course: 'Data Structures', submitted: '2026-08-09', status: 'submitted', score: null },
  { studentName: 'Rahul Verma', studentId: 'STU003', assignment: 'Design Patterns', course: 'OOP', submitted: '2026-08-08', status: 'graded', score: 88 },
  { studentName: 'Ananya Singh', studentId: 'STU004', assignment: 'Normalization Exercise', course: 'DBMS', submitted: null, status: 'late', score: null },
  { studentName: 'Neha Patel', studentId: 'STU005', assignment: 'Functional Calculator', course: 'Python Programming', submitted: '2026-08-10', status: 'submitted', score: null },
  { studentName: 'Arjun Mehta', studentId: 'STU006', assignment: 'Responsive Landing Page', course: 'Web Development', submitted: null, status: 'not_started', score: null },
  { studentName: 'Divya Krishnan', studentId: 'STU007', assignment: 'BST Implementation', course: 'Data Structures', submitted: '2026-08-09', status: 'graded', score: 79 },
  { studentName: 'Siddharth Joshi', studentId: 'STU008', assignment: 'Design Patterns', course: 'OOP', submitted: '2026-08-07', status: 'graded', score: 91 },
];
