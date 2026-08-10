import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CheckCircle, Circle, Menu, X, Copy, Check } from 'lucide-react';
import { COURSES } from '../../data/mockCourses';

export function LearningInterface() {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [completed, setCompleted] = useState(false);

  const course = COURSES.find(c => c.id === lessonId) || COURSES[0];
  const progress = course?.progress || 72;

  const codeContent = [
    '# Basic for loop with range()',
    'for i in range(5):',
    '    print(f"Iteration: {i}")',
    '',
    '# Iterating over a list',
    'fruits = ["apple", "banana", "cherry"]',
    'for fruit in fruits:',
    '    print(f"Fruit: {fruit}")',
    '',
    '# Enumerate for index + value',
    'for index, fruit in enumerate(fruits):',
    '    print(f"{index}: {fruit}")',
    '',
    '# List comprehension (Pythonic way)',
    'squares = [x**2 for x in range(10)]',
    'print(squares)  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]',
  ].join('\n');

  const copyToClipboard = () => {
    navigator.clipboard.writeText(codeContent).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Token-based syntax highlighting
  const highlightLine = (line: string, i: number) => {
    const isComment = line.trim().startsWith('#');
    const isKeyword = /^(for|if|else|in|range|def|return|import|from|with|while|try|except)\b/.test(line.trim().split(' ')[0]);

    let color = 'var(--text-primary)';
    if (isComment) color = '#8b949e';
    else if (line.trim().startsWith('fruits') || line.trim().startsWith('squares')) color = '#e2e8f0';

    return (
      <div key={i} style={{ display: 'flex', alignItems: 'flex-start' }}>
        <span style={{ color: '#4a5568', fontSize: '0.75rem', marginRight: 16, minWidth: 24, userSelect: 'none', textAlign: 'right', lineHeight: '1.7' }}>
          {i + 1}
        </span>
        <span style={{ color: isComment ? '#8b949e' : 'inherit', whiteSpace: 'pre' }}>
          {line.split(/('.*?'|".*?"|f".*?"|#.*$|\b(?:for|in|range|print|def|return|import|if|else|while)\b)/g).map((part, j) => {
            if (!part) return null;
            if (/^(for|in|range|print|def|return|import|if|else|while)$/.test(part)) {
              return <span key={j} style={{ color: '#ff7b72' }}>{part}</span>;
            }
            if (/^('.*?'|".*?"|f".*?")$/.test(part)) {
              return <span key={j} style={{ color: '#a5d6ff' }}>{part}</span>;
            }
            if (part.startsWith('#')) {
              return <span key={j} style={{ color: '#8b949e' }}>{part}</span>;
            }
            return <span key={j}>{part}</span>;
          })}
        </span>
      </div>
    );
  };

  return (
    <div
      className="animate-fade-in"
      style={{
        position: 'fixed', inset: 0,
        background: 'var(--bg-base)',
        display: 'flex', flexDirection: 'column',
        zIndex: 50, overflow: 'hidden',
      }}
    >
      {/* Top bar */}
      <header style={{
        height: 56,
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-surface)',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        paddingInline: 20,
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-ghost btn-sm"
            style={{ padding: 6 }}
          >
            <ChevronLeft size={18} />
          </button>
          <div>
            <div className="text-label" style={{ color: 'var(--text-muted)' }}>Course</div>
            <div className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{course.title}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 120, height: 6, background: 'var(--bg-elevated)', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ width: `${progress}%`, height: '100%', background: 'var(--accent-green)', borderRadius: 99, transition: 'width 0.5s ease' }} />
            </div>
            <span className="text-caption" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{progress}%</span>
          </div>
          <button
            onClick={() => setSidebarOpen(v => !v)}
            className="btn btn-ghost btn-sm"
            style={{ padding: 6 }}
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Content area */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', position: 'relative' }}>
        {/* Left: Lesson content */}
        <main style={{
          flex: 1, overflowY: 'auto',
          paddingBottom: 100,
        }}>
          <div style={{ maxWidth: 760, margin: '0 auto', padding: '40px 32px' }}>
            {/* Breadcrumb */}
            <div className="text-caption" style={{ color: 'var(--accent-blue)', fontWeight: 600, marginBottom: 8 }}>
              Unit 2 · Control Flow
            </div>

            {/* Title */}
            <h1 className="text-title" style={{ color: 'var(--text-primary)', marginBottom: 24 }}>
              For Loops in Python
            </h1>

            {/* Body */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 32 }}>
              <p className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                A <code style={{ background: 'var(--bg-elevated)', color: 'var(--accent-orange)', padding: '2px 6px', borderRadius: 6, border: '1px solid var(--border)', fontSize: '0.8rem' }}>for</code> loop
                is used for iterating over a sequence — a list, tuple, dictionary, set, or string. Python's
                for loop works more like an iterator method found in other object-oriented programming languages.
              </p>
              <p className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                The <code style={{ background: 'var(--bg-elevated)', color: 'var(--accent-orange)', padding: '2px 6px', borderRadius: 6, border: '1px solid var(--border)', fontSize: '0.8rem' }}>range()</code> function
                is commonly used with for loops to generate a sequence of numbers. It generates numbers
                starting from 0 (by default) up to but not including the specified value.
              </p>
            </div>

            {/* Code block */}
            <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)', marginBottom: 32 }}>
              {/* Code toolbar */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 16px',
                background: '#0a1628',
                borderBottom: '1px solid var(--border)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ display: 'flex', gap: 5 }}>
                    {['#ff5f57', '#ffbd2e', '#28c840'].map(c => (
                      <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
                    ))}
                  </div>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--text-muted)', marginLeft: 8 }}>
                    for_loops.py
                  </span>
                </div>
                <button
                  onClick={copyToClipboard}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 5,
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: copied ? 'var(--accent-green)' : 'var(--text-muted)',
                    fontSize: '0.75rem', fontFamily: 'monospace',
                    transition: 'color 0.2s',
                  }}
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              {/* Code content */}
              <div style={{
                background: '#0d1117',
                padding: '20px 16px',
                overflowX: 'auto',
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                fontSize: '0.8125rem',
                lineHeight: 1.7,
                color: '#e2e8f0',
              }}>
                {codeContent.split('\n').map((line, i) => highlightLine(line, i))}
              </div>
            </div>

            {/* Challenge box */}
            <div style={{
              padding: 20,
              borderRadius: 14,
              background: 'rgba(59,130,246,0.08)',
              border: '1px solid rgba(59,130,246,0.2)',
              marginBottom: 40,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: '1.1rem' }}>💡</span>
                <span className="text-subhead" style={{ color: 'var(--accent-blue)', fontWeight: 600 }}>Quick Challenge</span>
              </div>
              <p className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Modify the list comprehension to generate the first 10 cubic numbers (x³) instead of squares.
                What single change do you need to make?
              </p>
            </div>

            {/* Navigation buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <ChevronLeft size={16} /> Previous
              </button>
              <button
                className="btn btn-primary"
                onClick={() => setCompleted(true)}
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                {completed ? <><Check size={16} /> Completed!</> : 'Mark Complete & Next'}
                {!completed && <ChevronRight size={16} />}
              </button>
            </div>
          </div>
        </main>

        {/* Right: Course contents panel */}
        <aside style={{
          width: 280,
          background: 'var(--bg-surface)',
          borderLeft: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column',
          flexShrink: 0,
          // On mobile: overlay
          position: sidebarOpen ? 'absolute' : 'relative',
          right: 0, top: 0, bottom: 0,
          zIndex: 30,
          transform: sidebarOpen ? 'translateX(0)' : undefined,
        }}>
          <div style={{
            padding: '16px 16px 12px',
            borderBottom: '1px solid var(--border)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <span className="text-subhead" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Course Contents</span>
            <button className="btn btn-ghost btn-sm" onClick={() => setSidebarOpen(false)} style={{ padding: 4 }}>
              <X size={14} />
            </button>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '12px 8px' }}>
            {(course?.units || []).map((unit, ui) => (
              <div key={ui} style={{ marginBottom: 16 }}>
                <div className="text-label" style={{ color: 'var(--text-muted)', padding: '0 8px 6px' }}>{unit.title}</div>
                {(unit?.lessons || []).map((lesson, li) => {
                  const isCurrent = lesson.id === 'l-007';
                  return (
                    <div
                      key={li}
                      style={{
                        display: 'flex', alignItems: 'flex-start', gap: 10,
                        padding: '8px 10px',
                        borderRadius: 10,
                        background: isCurrent ? 'var(--bg-elevated)' : 'transparent',
                        border: isCurrent ? '1px solid var(--border-light)' : '1px solid transparent',
                        cursor: 'pointer',
                        transition: 'background 0.15s',
                        marginBottom: 2,
                      }}
                    >
                      <div style={{ marginTop: 1, flexShrink: 0 }}>
                        {lesson.completed ? (
                          <CheckCircle size={15} color="var(--accent-green)" fill="rgba(57,168,65,0.2)" />
                        ) : isCurrent ? (
                          <Circle size={15} color="var(--accent-green)" />
                        ) : (
                          <Circle size={15} color="var(--text-muted)" />
                        )}
                      </div>
                      <span className="text-body" style={{
                        color: isCurrent ? 'var(--text-primary)' : lesson.completed ? 'var(--text-secondary)' : 'var(--text-muted)',
                        fontWeight: isCurrent ? 600 : 400,
                        fontSize: '0.8125rem',
                        lineHeight: 1.4,
                      }}>
                        {lesson.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
