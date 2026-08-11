-- ====================================================================
-- NEXORA LMS — REALISTIC DATABASE SEED (CLOUDFLARE D1)
-- ====================================================================

-- ── 1. USERS ────────────────────────────────────────────────────────
INSERT OR REPLACE INTO users (id, name, email, password_hash, role, student_id, department, semester, avatar_url, status) VALUES
('USR_ADM_01', 'Dr. Sarah Jenkins', 'admin@eduflow.com', 'pbkdf2_sha256_mock_hash_admin', 'ADMIN', 'FAC-001', 'Computer Science & Engineering', NULL, NULL, 'ACTIVE'),
('USR_ADM_02', 'Prof. Rajesh Menon', 'rajesh.menon@nexora.edu', 'pbkdf2_sha256_mock_hash_admin', 'ADMIN', 'FAC-002', 'Information Technology', NULL, NULL, 'ACTIVE'),
('USR_STU_01', 'Prashant Kumar', 'student@eduflow.com', 'pbkdf2_sha256_mock_hash_student', 'STUDENT', 'STU-2024-8841', 'Computer Science & Engineering', 3, NULL, 'ACTIVE'),
('USR_STU_02', 'Ananya Singh', 'ananya.singh@nexora.edu', 'pbkdf2_sha256_mock_hash_student', 'STUDENT', 'STU-2024-8842', 'Computer Science & Engineering', 3, NULL, 'ACTIVE'),
('USR_STU_03', 'Aman Sharma', 'aman.sharma@nexora.edu', 'pbkdf2_sha256_mock_hash_student', 'STUDENT', 'STU-2024-8843', 'Computer Science & Engineering', 3, NULL, 'ACTIVE'),
('USR_STU_04', 'Neha Patel', 'neha.patel@nexora.edu', 'pbkdf2_sha256_mock_hash_student', 'STUDENT', 'STU-2024-8844', 'Computer Science & Engineering', 3, NULL, 'ACTIVE'),
('USR_STU_05', 'Siddharth Joshi', 'siddharth.joshi@nexora.edu', 'pbkdf2_sha256_mock_hash_student', 'STUDENT', 'STU-2024-8845', 'Computer Science & Engineering', 3, NULL, 'ACTIVE'),
('USR_STU_06', 'Rahul Verma', 'rahul.verma@nexora.edu', 'pbkdf2_sha256_mock_hash_student', 'STUDENT', 'STU-2024-8846', 'Computer Science & Engineering', 3, NULL, 'AT_RISK'),
('USR_STU_07', 'Arjun Mehta', 'arjun.mehta@nexora.edu', 'pbkdf2_sha256_mock_hash_student', 'STUDENT', 'STU-2024-8847', 'Computer Science & Engineering', 3, NULL, 'AT_RISK'),
('USR_STU_08', 'Divya Krishnan', 'divya.krishnan@nexora.edu', 'pbkdf2_sha256_mock_hash_student', 'STUDENT', 'STU-2024-8848', 'Computer Science & Engineering', 3, NULL, 'ACTIVE'),
('USR_STU_09', 'Sneha Rawat', 'sneha.rawat@nexora.edu', 'pbkdf2_sha256_mock_hash_student', 'STUDENT', 'STU-2024-8849', 'Computer Applications', 5, NULL, 'ACTIVE'),
('USR_STU_10', 'Varun Mishra', 'varun.mishra@nexora.edu', 'pbkdf2_sha256_mock_hash_student', 'STUDENT', 'STU-2024-8850', 'Computer Applications', 5, NULL, 'ACTIVE'),
('USR_STU_11', 'Pooja Iyer', 'pooja.iyer@nexora.edu', 'pbkdf2_sha256_mock_hash_student', 'STUDENT', 'STU-2024-8851', 'Computer Science & Engineering', 2, NULL, 'ACTIVE'),
('USR_STU_12', 'Karan Bhatia', 'karan.bhatia@nexora.edu', 'pbkdf2_sha256_mock_hash_student', 'STUDENT', 'STU-2024-8852', 'Computer Science & Engineering', 2, NULL, 'INACTIVE');

-- ── 2. COURSES ──────────────────────────────────────────────────────
INSERT OR REPLACE INTO courses (id, title, slug, code, description, short_description, thumbnail, category, difficulty, duration, status, created_by) VALUES
('CRS_01', 'Python Programming Masterclass', 'python-programming', 'MCA301', 'Complete foundation in modern Python syntax, functional programming, object-oriented principles, decorators, and system architecture.', 'Master Python 3 from basics to advanced OOP and asynchronous workflows.', 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80', 'Computer Science', 'Intermediate', '45 Hours', 'PUBLISHED', 'USR_ADM_01'),
('CRS_02', 'Data Structures & Algorithms', 'data-structures-algorithms', 'MCA302', 'In-depth analysis of arrays, linked lists, binary search trees, graph algorithms, dynamic programming, and asymptotic computational complexity.', 'Core DSA concepts with comprehensive problem-solving techniques.', 'https://images.unsplash.com/photo-1516116211227-bbc13c6b24d7?w=800&q=80', 'Computer Science', 'Advanced', '60 Hours', 'PUBLISHED', 'USR_ADM_01'),
('CRS_03', 'Object-Oriented Programming', 'object-oriented-programming', 'MCA303', 'Master design patterns, abstraction, encapsulation, polymorphic architectures, and clean code principles in production systems.', 'Design robust architectures using proven OOP patterns.', 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80', 'Software Engineering', 'Intermediate', '40 Hours', 'PUBLISHED', 'USR_ADM_02'),
('CRS_04', 'Database Management Systems', 'database-management-systems', 'MCA304', 'Relational database theory, ANSI SQL, Boyce-Codd Normal Form, indexing strategies, transaction ACID isolation, and NoSQL fundamentals.', 'Deep dive into relational modeling, SQL optimization, and query plans.', 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80', 'Database Systems', 'Intermediate', '42 Hours', 'PUBLISHED', 'USR_ADM_01'),
('CRS_05', 'Computer Networks & Protocols', 'computer-networks-protocols', 'MCA306', 'OSI reference model, TCP/IP stack, socket programming, routing protocols, TLS/SSL cryptography, and network security architectures.', 'Understand how the internet functions at the packet and protocol level.', 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80', 'Networking', 'Intermediate', '38 Hours', 'PUBLISHED', 'USR_ADM_02'),
('CRS_06', 'Full-Stack Web Development', 'full-stack-web-development', 'MCA308', 'Modern frontend engineering with React, TypeScript, state management, REST APIs, Tailwind CSS, and distributed edge deployment.', 'Build and deploy scalable full-stack web applications.', 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800&q=80', 'Web Development', 'Intermediate', '50 Hours', 'PUBLISHED', 'USR_ADM_02');

-- ── 3. COURSE ENROLLMENTS ───────────────────────────────────────────
INSERT OR REPLACE INTO course_enrollments (id, student_id, course_id, enrolled_at, status) VALUES
('ENR_01', 'USR_STU_01', 'CRS_01', '2026-06-01 00:00:00', 'ACTIVE'),
('ENR_02', 'USR_STU_01', 'CRS_02', '2026-06-01 00:00:00', 'ACTIVE'),
('ENR_03', 'USR_STU_01', 'CRS_03', '2026-06-01 00:00:00', 'ACTIVE'),
('ENR_04', 'USR_STU_01', 'CRS_04', '2026-06-01 00:00:00', 'ACTIVE'),
('ENR_05', 'USR_STU_01', 'CRS_05', '2026-06-01 00:00:00', 'COMPLETED'),
('ENR_06', 'USR_STU_01', 'CRS_06', '2026-06-01 00:00:00', 'ACTIVE'),
('ENR_07', 'USR_STU_02', 'CRS_01', '2026-06-01 00:00:00', 'ACTIVE'),
('ENR_08', 'USR_STU_02', 'CRS_02', '2026-06-01 00:00:00', 'ACTIVE'),
('ENR_09', 'USR_STU_03', 'CRS_01', '2026-06-01 00:00:00', 'ACTIVE');

-- ── 4. MODULES (CRS_01: Python Masterclass) ─────────────────────────
INSERT OR REPLACE INTO course_modules (id, course_id, title, description, position) VALUES
('MOD_01', 'CRS_01', 'Unit 1: Python Fundamentals & Data Types', 'Variables, memory references, control flow, loops, and list comprehensions.', 1),
('MOD_02', 'CRS_01', 'Unit 2: Data Structures & Collections', 'Dictionaries, sets, tuples, collections module, and immutable patterns.', 2),
('MOD_03', 'CRS_01', 'Unit 3: Functions, Scope & Closures', 'First-class citizens, decorators, *args/**kwargs, and generator pipelines.', 3),
('MOD_04', 'CRS_01', 'Unit 4: Object-Oriented Architecture', 'Dunder methods, metaclasses, abstract base classes, and polymorphism.', 4);

-- ── 5. LESSONS (CRS_01) ─────────────────────────────────────────────
INSERT OR REPLACE INTO lessons (id, module_id, title, slug, content, content_type, duration, position, status) VALUES
('LES_01', 'MOD_01', 'Introduction to Python & Runtime Environment', 'intro-to-python', '# Introduction to Python\n\nPython is a high-level, interpreted language designed for readability and productivity.', 'TEXT', '25 mins', 1, 'PUBLISHED'),
('LES_02', 'MOD_01', 'Variables, Primitive Types & Memory Models', 'variables-memory', '# Memory Models\n\nEverything in Python is an object. Variables are pointers to memory locations.', 'TEXT', '35 mins', 2, 'PUBLISHED'),
('LES_03', 'MOD_01', 'Conditional Logic & Pattern Matching', 'conditionals-match', '# Pattern Matching\n\nPython 3.10 introduced structural pattern matching via `match` and `case`.', 'CODE', '30 mins', 3, 'PUBLISHED'),
('LES_04', 'MOD_01', 'Iterators, Generators & Loop Constructs', 'loops-iterators', '# Loop Constructs\n\nUnderstanding `for`, `while`, `zip`, and `enumerate` across iterable protocols.', 'TEXT', '40 mins', 4, 'PUBLISHED'),
('LES_05', 'MOD_01', 'List Comprehensions & Set Filtering', 'comprehensions', '# Comprehensions\n\nEfficient inline list, set, and dict comprehension syntaxes.', 'CODE', '35 mins', 5, 'PUBLISHED'),

('LES_06', 'MOD_02', 'Lists, Slices & Memory Allocation', 'lists-slices', '# Lists & Slices\n\nDeep-dive into dynamic array resizing and slicing strides `[start:stop:step]`.', 'CODE', '40 mins', 1, 'PUBLISHED'),
('LES_07', 'MOD_02', 'Dictionaries, Hash Maps & Collisions', 'dictionaries-hashing', '# Dictionaries\n\nHash tables under the hood and time complexity `O(1)` amortized lookups.', 'TEXT', '45 mins', 2, 'PUBLISHED'),
('LES_08', 'MOD_02', 'Tuples, NamedTuples & Immutability', 'tuples-immutability', '# Tuples\n\nImmutable sequences and memory compactness benefits.', 'TEXT', '30 mins', 3, 'PUBLISHED'),
('LES_09', 'MOD_02', 'Set Algebra & Fast Membership Testing', 'set-algebra', '# Sets\n\nMathematical union, intersection, difference, and disjoint operations.', 'CODE', '30 mins', 4, 'PUBLISHED'),
('LES_10', 'MOD_02', 'Collections Module (Counter, DefaultDict, Deque)', 'collections-module', '# Collections\n\nHigh-performance specialized container datatypes.', 'CODE', '45 mins', 5, 'PUBLISHED'),

('LES_11', 'MOD_03', 'Defining Functions, Parameters & Packing', 'defining-functions', '# Functions\n\nPositional-only, keyword-only parameters and unpacking operators `*` and `**`.', 'CODE', '40 mins', 1, 'PUBLISHED'),
('LES_12', 'MOD_03', 'Scope, LEGB Rule & Global/Nonlocal Keywords', 'scope-legb', '# Scope & LEGB\n\nLocal, Enclosing, Global, and Built-in namespace resolution.', 'TEXT', '35 mins', 2, 'PUBLISHED'),
('LES_13', 'MOD_03', 'Higher-Order Functions & Lambda Expressions', 'higher-order-lambdas', '# Higher Order Functions\n\nPassing functions as arguments, `map()`, `filter()`, `reduce()`.', 'CODE', '35 mins', 3, 'PUBLISHED'),
('LES_14', 'MOD_03', 'Closures & Function Factories', 'closures-factories', '# Closures\n\nEncapsulating lexical environments within inner functions.', 'CODE', '45 mins', 4, 'PUBLISHED'),
('LES_15', 'MOD_03', 'Writing Custom Decorators & Stacking', 'custom-decorators', '# Decorators\n\nMetaprogramming with `@functools.wraps`, parameterised decorators, and timing wrappers.', 'CODE', '50 mins', 5, 'PUBLISHED'),
('LES_16', 'MOD_03', 'Generator Functions & Yield Pipelines', 'generators-yield', '# Generators\n\nMemory-efficient streaming pipelines using `yield` and `yield from`.', 'CODE', '45 mins', 6, 'PUBLISHED'),

('LES_17', 'MOD_04', 'Classes, Instances & Initializer Methods', 'classes-instances', '# Classes & Instances\n\nDefining classes, `__init__`, and `self` reference mechanics.', 'CODE', '45 mins', 1, 'PUBLISHED'),
('LES_18', 'MOD_04', 'Encapsulation & Property Decorators', 'properties-encapsulation', '# Encapsulation\n\nGetters, setters, `@property`, and private name-mangling conventions.', 'CODE', '40 mins', 2, 'PUBLISHED'),
('LES_19', 'MOD_04', 'Inheritance & Method Resolution Order (MRO)', 'inheritance-mro', '# Inheritance & MRO\n\nMultiple inheritance, `super()`, and C3 linearization algorithms.', 'TEXT', '50 mins', 3, 'PUBLISHED'),
('LES_20', 'MOD_04', 'Polymorphism & Duck Typing Protocols', 'polymorphism-protocols', '# Polymorphism\n\nImplementing protocols, ABCs, and structural subtyping.', 'CODE', '40 mins', 4, 'PUBLISHED'),
('LES_21', 'MOD_04', 'Special Magic / Dunder Methods', 'dunder-methods', '# Magic Methods\n\n`__str__`, `__repr__`, `__len__`, `__getitem__`, `__enter__`, `__exit__`.', 'CODE', '55 mins', 5, 'PUBLISHED'),
('LES_22', 'MOD_04', 'Context Managers & Resource Cleanup', 'context-managers', '# Context Managers\n\nWriting clean resource management with `with` and `@contextmanager`.', 'CODE', '45 mins', 6, 'PUBLISHED'),
('LES_23', 'MOD_04', 'Metaclasses & Class Creation Mechanics', 'metaclasses', '# Metaclasses\n\nClasses that create classes: `type` and `__new__` lifecycle.', 'TEXT', '50 mins', 7, 'PUBLISHED'),
('LES_24', 'MOD_04', 'Modern Python Typing & Static Verification', 'typing-mypy', '# Static Typing\n\nType annotations, Generics, TypeVar, and static verification with mypy.', 'CODE', '40 mins', 8, 'PUBLISHED'),
('LES_25', 'MOD_04', 'Capstone Architecture Project', 'capstone-project', '# Capstone Architecture\n\nBuilding an asynchronous enterprise service with clean modular design.', 'DOCUMENT', '60 mins', 9, 'PUBLISHED');

-- ── 6. REAL LESSON PROGRESS FOR PRASHANT (18 completed / 25 total = 72%) ──
INSERT OR REPLACE INTO lesson_progress (id, student_id, lesson_id, started_at, completed_at, progress_percentage, last_accessed_at) VALUES
('PRG_01', 'USR_STU_01', 'LES_01', '2026-07-01 10:00:00', '2026-07-01 10:25:00', 100, '2026-07-01 10:25:00'),
('PRG_02', 'USR_STU_01', 'LES_02', '2026-07-02 11:00:00', '2026-07-02 11:35:00', 100, '2026-07-02 11:35:00'),
('PRG_03', 'USR_STU_01', 'LES_03', '2026-07-03 14:00:00', '2026-07-03 14:30:00', 100, '2026-07-03 14:30:00'),
('PRG_04', 'USR_STU_01', 'LES_04', '2026-07-04 09:00:00', '2026-07-04 09:40:00', 100, '2026-07-04 09:40:00'),
('PRG_05', 'USR_STU_01', 'LES_05', '2026-07-05 16:00:00', '2026-07-05 16:35:00', 100, '2026-07-05 16:35:00'),
('PRG_06', 'USR_STU_01', 'LES_06', '2026-07-08 10:00:00', '2026-07-08 10:40:00', 100, '2026-07-08 10:40:00'),
('PRG_07', 'USR_STU_01', 'LES_07', '2026-07-09 11:00:00', '2026-07-09 11:45:00', 100, '2026-07-09 11:45:00'),
('PRG_08', 'USR_STU_01', 'LES_08', '2026-07-10 15:00:00', '2026-07-10 15:30:00', 100, '2026-07-10 15:30:00'),
('PRG_09', 'USR_STU_01', 'LES_09', '2026-07-11 17:00:00', '2026-07-11 17:30:00', 100, '2026-07-11 17:30:00'),
('PRG_10', 'USR_STU_01', 'LES_10', '2026-07-12 10:00:00', '2026-07-12 10:45:00', 100, '2026-07-12 10:45:00'),
('PRG_11', 'USR_STU_01', 'LES_11', '2026-07-15 14:00:00', '2026-07-15 14:40:00', 100, '2026-07-15 14:40:00'),
('PRG_12', 'USR_STU_01', 'LES_12', '2026-07-16 16:00:00', '2026-07-16 16:35:00', 100, '2026-07-16 16:35:00'),
('PRG_13', 'USR_STU_01', 'LES_13', '2026-07-18 11:00:00', '2026-07-18 11:35:00', 100, '2026-07-18 11:35:00'),
('PRG_14', 'USR_STU_01', 'LES_14', '2026-07-20 09:00:00', '2026-07-20 09:45:00', 100, '2026-07-20 09:45:00'),
('PRG_15', 'USR_STU_01', 'LES_15', '2026-07-22 13:00:00', '2026-07-22 13:50:00', 100, '2026-07-22 13:50:00'),
('PRG_16', 'USR_STU_01', 'LES_16', '2026-07-25 15:00:00', '2026-07-25 15:45:00', 100, '2026-07-25 15:45:00'),
('PRG_17', 'USR_STU_01', 'LES_17', '2026-08-01 10:00:00', '2026-08-01 10:45:00', 100, '2026-08-01 10:45:00'),
('PRG_18', 'USR_STU_01', 'LES_18', '2026-08-04 14:00:00', '2026-08-04 14:40:00', 100, '2026-08-04 14:40:00'),
('PRG_19', 'USR_STU_01', 'LES_19', '2026-08-10 16:00:00', NULL, 30, '2026-08-10 16:30:00');

-- ── 7. ASSIGNMENTS ──────────────────────────────────────────────────
INSERT OR REPLACE INTO assignments (id, course_id, module_id, title, description, instructions, due_date, max_score, status, created_by) VALUES
('ASG_01', 'CRS_01', 'MOD_03', 'Functional Calculator with Error Handlers', 'Build a fully modular calculator supporting chained operations and custom error logging.', '1. Implement add, sub, mul, div functions.\n2. Add input type validation decorators.\n3. Implement edge-case zero divisor handling.\n4. Write 10 unit test assertions.', '2026-08-11', 100, 'PUBLISHED', 'USR_ADM_01'),
('ASG_02', 'CRS_02', NULL, 'Binary Search Tree Implementation', 'Construct a self-balancing BST with inorder, preorder, postorder traversals and search complexity analysis.', 'Implement insert(), delete(), search(), and balance() methods.', '2026-08-14', 100, 'PUBLISHED', 'USR_ADM_01'),
('ASG_03', 'CRS_03', NULL, 'Design Pattern Implementation (Observer & Factory)', 'Implement a loose-coupled event notification system using Observer and Abstract Factory patterns.', 'Provide clean interfaces and UML architecture diagram.', '2026-08-16', 100, 'PUBLISHED', 'USR_ADM_02'),
('ASG_04', 'CRS_04', NULL, 'Database Schema Normalization & Query Tuning', 'Normalize a denormalized e-commerce transaction dataset into 3NF/BCNF with optimized composite indexes.', 'Submit schema DDL and EXPLAIN query plans.', '2026-08-18', 100, 'PUBLISHED', 'USR_ADM_01');

-- ── 8. ASSIGNMENT SUBMISSIONS ───────────────────────────────────────
INSERT OR REPLACE INTO assignment_submissions (id, assignment_id, student_id, submission_text, file_url, score, feedback, status, graded_at, graded_by) VALUES
('SUB_01', 'ASG_01', 'USR_STU_01', 'def calculate(a, b, op): ... # Attached full repository link', 'https://storage.nexora.edu/submissions/stu01_asg01.py', NULL, NULL, 'SUBMITTED', NULL, NULL),
('SUB_02', 'ASG_01', 'USR_STU_02', 'Calculator completed with 15 test cases.', 'https://storage.nexora.edu/submissions/stu02_asg01.py', 98, 'Exceptional code structure and thorough test coverage.', 'GRADED', '2026-08-10 14:00:00', 'USR_ADM_01'),
('SUB_03', 'ASG_01', 'USR_STU_03', 'Implemented all arithmetic handlers and CLI wrapper.', 'https://storage.nexora.edu/submissions/stu03_asg01.py', 92, 'Well written. Minor improvement needed in float precision.', 'GRADED', '2026-08-10 15:30:00', 'USR_ADM_01'),
('SUB_04', 'ASG_03', 'USR_STU_01', 'Observer pattern implemented with thread-safe event dispatcher.', 'https://storage.nexora.edu/submissions/stu01_asg03.zip', 91, 'Clean decoupled architecture and adherence to SOLID principles.', 'GRADED', '2026-08-08 12:00:00', 'USR_ADM_02');

-- ── 9. ASSESSMENTS ──────────────────────────────────────────────────
INSERT OR REPLACE INTO assessments (id, course_id, title, description, duration_minutes, passing_percentage, max_attempts, status) VALUES
('ASM_01', 'CRS_01', 'Python Fundamentals & Swiftness Arena', 'Timed assessment testing data types, control flow, functions, and algorithmic complexity.', 20, 70, 3, 'PUBLISHED'),
('ASM_02', 'CRS_02', 'Trees & Graph Traversal Challenge', 'Assessments on tree rotations, BFS/DFS traversal mechanics, and Dijkstra algorithm.', 30, 65, 2, 'PUBLISHED'),
('ASM_03', 'CRS_04', 'SQL Normalization & Indexing Diagnostic', 'Comprehensive diagnostic covering 3NF, BCNF anomalies, B-Trees, and query optimization.', 25, 75, 2, 'PUBLISHED');

-- ── 10. ASSESSMENT QUESTIONS (ASM_01) ───────────────────────────────
INSERT OR REPLACE INTO assessment_questions (id, assessment_id, question, question_type, points, position, explanation) VALUES
('QST_01', 'ASM_01', 'What is the average time complexity of a key lookup in a standard Python dictionary?', 'MULTIPLE_CHOICE', 5, 1, 'Python dictionaries use open addressing hash tables with amortized O(1) lookup time.'),
('QST_02', 'ASM_01', 'Which keyword is used to access and modify a variable in the nearest enclosing non-global scope?', 'MULTIPLE_CHOICE', 5, 2, 'The `nonlocal` keyword allows rebinding variables in outer enclosing function scopes according to the LEGB rule.'),
('QST_03', 'ASM_01', 'What dunder method is executed when an object is used as a context manager inside a `with` statement?', 'MULTIPLE_CHOICE', 5, 3, '`__enter__()` is called upon entering the with block, and `__exit__()` is called upon leaving.'),
('QST_04', 'ASM_01', 'What is the result of evaluating `bool([])` and `bool([0])` in Python?', 'MULTIPLE_CHOICE', 5, 4, 'An empty list `[]` evaluates to `False`, while a non-empty list `[0]` evaluates to `True`.');

-- ── 11. ASSESSMENT OPTIONS (ASM_01) ─────────────────────────────────
INSERT OR REPLACE INTO assessment_options (id, question_id, option_text, is_correct, position) VALUES
('OPT_01', 'QST_01', 'O(1)', 1, 1),
('OPT_02', 'QST_01', 'O(n)', 0, 2),
('OPT_03', 'QST_01', 'O(log n)', 0, 3),
('OPT_04', 'QST_01', 'O(n log n)', 0, 4),

('OPT_05', 'QST_02', 'global', 0, 1),
('OPT_06', 'QST_02', 'nonlocal', 1, 2),
('OPT_07', 'QST_02', 'enclosing', 0, 3),
('OPT_08', 'QST_02', 'outer', 0, 4),

('OPT_09', 'QST_03', '__enter__', 1, 1),
('OPT_10', 'QST_03', '__open__', 0, 2),
('OPT_11', 'QST_03', '__start__', 0, 3),
('OPT_12', 'QST_03', '__init__', 0, 4),

('OPT_13', 'QST_04', 'False and True', 1, 1),
('OPT_14', 'QST_04', 'True and False', 0, 2),
('OPT_15', 'QST_04', 'False and False', 0, 3),
('OPT_16', 'QST_04', 'True and True', 0, 4);

-- ── 12. ASSESSMENT ATTEMPTS (Leaderboard Ranking) ───────────────────
INSERT OR REPLACE INTO assessment_attempts (id, assessment_id, student_id, started_at, submitted_at, score, percentage, status, speed_seconds, streak_count, total_xp) VALUES
('ATT_01', 'ASM_01', 'USR_STU_02', '2026-08-09 10:00:00', '2026-08-09 10:03:12', 20, 100, 'COMPLETED', 192, 12, 1280),
('ATT_02', 'ASM_01', 'USR_STU_05', '2026-08-09 11:00:00', '2026-08-09 11:04:05', 20, 100, 'COMPLETED', 245, 10, 1210),
('ATT_03', 'ASM_01', 'USR_STU_01', '2026-08-09 14:00:00', '2026-08-09 14:04:40', 20, 100, 'COMPLETED', 280, 8, 1160),
('ATT_04', 'ASM_01', 'USR_STU_03', '2026-08-09 15:00:00', '2026-08-09 15:06:10', 18, 90, 'COMPLETED', 370, 6, 980),
('ATT_05', 'ASM_01', 'USR_STU_04', '2026-08-09 16:00:00', '2026-08-09 16:07:30', 17, 85, 'COMPLETED', 450, 4, 890);

-- ── 13. NOTIFICATIONS ───────────────────────────────────────────────
INSERT OR REPLACE INTO notifications (id, user_id, title, message, type, read_at) VALUES
('NOT_01', 'USR_STU_01', 'Assignment Due Soon', 'Functional Calculator assignment is due on Aug 11. Complete your test cases.', 'ASSIGNMENT', NULL),
('NOT_02', 'USR_STU_01', 'New Resource Uploaded', 'Prof. Rajesh Menon uploaded "Functions & Decorators Notes" for Python Programming.', 'COURSE', NULL),
('NOT_03', 'USR_STU_01', 'Assessment Graded: 91%', 'Your OOP Principles Assignment has been graded with a score of 91/100.', 'ACHIEVEMENT', '2026-08-09 15:00:00'),
('NOT_04', 'USR_ADM_01', '14 Assignments Awaiting Review', 'Functional Calculator submissions from MCA Semester 3 are queued for instructor grading.', 'ASSIGNMENT', NULL),
('NOT_05', 'USR_ADM_01', '2 Students At-Risk Detected', 'Rahul Verma and Arjun Mehta have fallen below the 60% progress milestone.', 'SYSTEM', NULL);

-- ── 14. AUDIT LOGS ──────────────────────────────────────────────────
INSERT OR REPLACE INTO audit_logs (id, user_id, action, entity_type, entity_id, metadata, timestamp) VALUES
('AUD_01', 'USR_ADM_01', 'COURSE_PUBLISHED', 'COURSE', 'CRS_01', '{"title":"Python Programming Masterclass"}', '2026-06-01 09:00:00'),
('AUD_02', 'USR_ADM_01', 'ASSIGNMENT_CREATED', 'ASSIGNMENT', 'ASG_01', '{"title":"Functional Calculator with Error Handlers"}', '2026-07-15 10:30:00'),
('AUD_03', 'USR_ADM_02', 'GRADE_SUBMITTED', 'ASSIGNMENT_SUBMISSION', 'SUB_02', '{"score":98,"student":"Ananya Singh"}', '2026-08-10 14:00:00'),
('AUD_04', 'USR_ADM_01', 'STUDENT_STATUS_FLAGGED', 'USER', 'USR_STU_06', '{"status":"AT_RISK","reason":"Low engagement"}', '2026-08-10 16:00:00');

-- ── 15. RESOURCES ───────────────────────────────────────────────────
INSERT OR REPLACE INTO resources (id, course_id, title, file_url, file_type, file_size, category) VALUES
('RES_01', 'CRS_01', 'Python 3 Standard Library Quick Reference', 'https://storage.nexora.edu/resources/python_reference.pdf', 'pdf', '1.2 MB', 'Reference Material'),
('RES_02', 'CRS_01', 'Functions, Closures & Decorators Lecture Notes', 'https://storage.nexora.edu/resources/functions_decorators.pdf', 'pdf', '856 KB', 'Lecture Notes'),
('RES_03', 'CRS_02', 'BST & Tree Balancing Lecture Slides', 'https://storage.nexora.edu/resources/bst_slides.ppt', 'ppt', '4.3 MB', 'Presentations'),
('RES_04', 'CRS_04', 'SQL Normalization & Indexing Cheat Sheet', 'https://storage.nexora.edu/resources/sql_normalization.pdf', 'pdf', '512 KB', 'Assignments');
