import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft, ChevronRight, CheckCircle2, Circle, Menu, X,
  Copy, Check, Terminal, Sparkles, ArrowLeft
} from 'lucide-react';
import { COURSES } from '../../data/mockCourses';

export function LearningInterface() {
  const { lessonId } = useParams<{ lessonId: string }>();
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
    '# Iterating over a list of items',
    'fruits = ["apple", "banana", "cherry"]',
    'for fruit in fruits:',
    '    print(f"Fruit: {fruit}")',
    '',
    '# Enumerate for index + value access',
    'for index, fruit in enumerate(fruits):',
    '    print(f"{index}: {fruit}")',
    '',
    '# List comprehension (Pythonic paradigm)',
    'squares = [x**2 for x in range(10)]',
    'print(squares)  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]',
  ].join('\n');

  const copyToClipboard = () => {
    navigator.clipboard.writeText(codeContent).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlightLine = (line: string, i: number) => {
    const isComment = line.trim().startsWith('#');

    return (
      <div key={i} style={{ display: 'flex', alignItems: 'flex-start' }}>
        <span
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.75rem',
            marginRight: 16,
            minWidth: 24,
            userSelect: 'none',
            textAlign: 'right',
            lineHeight: '1.7',
            fontFamily: 'monospace',
          }}
        >
          {i + 1}
        </span>
        <span style={{ color: isComment ? '#8b949e' : 'inherit', whiteSpace: 'pre' }}>
          {line.split(/('.*?'|".*?"|f".*?"|#.*$|\b(?:for|in|range|print|def|return|import|if|else|while)\b)/g).map((part, j) => {
            if (!part) return null;
            if (/^(for|in|range|print|def|return|import|if|else|while)$/.test(part)) {
              return <span key={j} style={{ color: 'var(--accent-green)', fontWeight: 600 }}>{part}</span>;
            }
            if (/^('.*?'|".*?"|f".*?")$/.test(part)) {
              return <span key={j} style={{ color: '#60a5fa' }}>{part}</span>;
            }
            if (part.startsWith('#')) {
              return <span key={j} style={{ color: 'var(--text-muted)' }}>{part}</span>;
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
        position: 'fixed',
        inset: 0,
        background: 'var(--bg-base)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 50,
        overflow: 'hidden',
      }}
    >
      {/* ── Top Runner Bar ────────────────────────────────────────── */}
      <header
        style={{
          height: 58,
          borderBottom: '1px solid var(--border)',
          background: 'var(--bg-surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingInline: 20,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-ghost btn-sm"
            style={{ padding: 6, borderRadius: 8 }}
            title="Go back"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <div className="text-caption" style={{ color: 'var(--text-muted)', lineHeight: 1 }}>Course</div>
            <div className="text-body" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{course.title}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div className="hidden sm:flex items-center gap-3">
            <div style={{ width: 100, height: 6, background: 'var(--bg-elevated)', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ width: `${progress}%`, height: '100%', background: 'var(--accent-green)', borderRadius: 99 }} />
            </div>
            <span className="text-caption" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{progress}%</span>
          </div>

          <button
            onClick={() => setSidebarOpen(v => !v)}
            className="btn btn-ghost btn-sm"
            style={{ padding: 6, borderRadius: 8 }}
            title="Toggle Curriculum Drawer"
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* ── Main Learning View Area ───────────────────────────────── */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', position: 'relative' }}>
        
        {/* Left: Focused Lesson Content */}
        <main
          style={{
            flex: 1,
            overflowY: 'auto',
            paddingBottom: 80,
          }}
        >
          <div style={{ maxWidth: 760, margin: '0 auto', padding: '36px 24px' }}>
            {/* Unit Breadcrumb */}
            <div className="flex items-center gap-2 mb-2">
              <span className="badge badge-green" style={{ fontSize: '0.625rem' }}>Unit 3</span>
              <span className="text-caption" style={{ color: 'var(--text-muted)' }}>Functions & Scope</span>
            </div>

            {/* Lesson Title */}
            <h1 className="text-display" style={{ fontSize: '1.75rem', marginBottom: 20 }}>
              For Loops & Iteration Mechanics
            </h1>

            {/* Explanation Body */}
            <div className="flex flex-col gap-4 text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 28 }}>
              <p>
                A <code style={{ background: 'var(--bg-elevated)', color: 'var(--accent-green)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontSize: '0.8rem', fontFamily: 'monospace' }}>for</code> loop
                is used for iterating over a sequence — such as a list, tuple, dictionary, set, or string. Unlike traditional index-counter loops in C/Java, Python's for loop operates as an iterator over iterable items.
              </p>
              <p>
                The <code style={{ background: 'var(--bg-elevated)', color: 'var(--accent-green)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontSize: '0.8rem', fontFamily: 'monospace' }}>range()</code> function
                generates an immutable sequence of numbers starting from 0 (by default) up to but not including the specified endpoint.
              </p>
            </div>

            {/* Syntax Highlighted Code Block */}
            <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border)', marginBottom: 28 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 16px',
                  background: '#090e18',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff5f57' }} />
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ffbd2e' }} />
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#28c840' }} />
                  <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--text-muted)', marginLeft: 8 }}>
                    for_loops_example.py
                  </span>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="btn btn-ghost btn-sm"
                  style={{ fontSize: '0.75rem', padding: '2px 8px', height: 'auto' }}
                >
                  {copied ? <Check size={12} color="var(--accent-green)" /> : <Copy size={12} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div
                style={{
                  background: '#080d16',
                  padding: '16px 18px',
                  overflowX: 'auto',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.8125rem',
                  lineHeight: 1.7,
                  color: '#e2e8f0',
                }}
              >
                {codeContent.split('\n').map((line, i) => highlightLine(line, i))}
              </div>
            </div>

            {/* Practice Challenge Box */}
            <div
              className="p-4 rounded-xl mb-8"
              style={{
                background: 'rgba(57,168,65,0.06)',
                border: '1px solid rgba(57,168,65,0.25)',
              }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <Sparkles size={16} color="var(--accent-green)" />
                <span className="text-subhead" style={{ color: 'var(--accent-green)', fontWeight: 600 }}>Quick Practice Challenge</span>
              </div>
              <p className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Refactor the list comprehension above to produce only odd squares for integers between 1 and 20. Hint: Combine with an <code style={{ color: 'var(--text-primary)', fontFamily: 'monospace' }}>if x % 2 != 0</code> clause.
              </p>
            </div>

            {/* Bottom Controls */}
            <div className="flex justify-between items-center pt-4 border-t border-[var(--border)]">
              <button
                onClick={() => navigate(-1)}
                className="btn btn-secondary btn-sm"
              >
                <ChevronLeft size={16} /> Previous Lesson
              </button>
              <button
                onClick={() => setCompleted(true)}
                className="btn btn-primary"
              >
                {completed ? <><Check size={16} /> Completed!</> : <>Mark Complete & Next <ChevronRight size={16} /></>}
              </button>
            </div>
          </div>
        </main>

        {/* Right: Course Contents Sidebar / Drawer */}
        <aside
          style={{
            width: 280,
            background: 'var(--bg-surface)',
            borderLeft: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            flexShrink: 0,
            position: sidebarOpen ? 'absolute' : 'relative',
            right: 0,
            top: 0,
            bottom: 0,
            zIndex: 30,
            boxShadow: sidebarOpen ? 'var(--shadow-dropdown)' : 'none',
          }}
        >
          <div
            style={{
              padding: '14px 16px',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span className="text-subhead" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
              Course Syllabus
            </span>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setSidebarOpen(false)}
              style={{ padding: 4 }}
            >
              <X size={14} />
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '12px 10px' }}>
            {(course?.units || []).map((unit, ui) => (
              <div key={ui} style={{ marginBottom: 16 }}>
                <div className="text-label" style={{ padding: '0 6px 6px', color: 'var(--text-muted)' }}>
                  {unit.title}
                </div>
                {(unit?.lessons || []).map((lesson, li) => {
                  const isCurrent = lesson.id === 'l-007';
                  return (
                    <div
                      key={li}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '8px 10px',
                        borderRadius: 8,
                        background: isCurrent ? 'rgba(57,168,65,0.12)' : 'transparent',
                        border: isCurrent ? '1px solid var(--accent-green)' : '1px solid transparent',
                        cursor: 'pointer',
                        marginBottom: 2,
                        transition: 'background 0.15s ease',
                      }}
                    >
                      {lesson.completed ? (
                        <CheckCircle2 size={15} color="var(--accent-green)" />
                      ) : isCurrent ? (
                        <Circle size={15} color="var(--accent-green)" />
                      ) : (
                        <Circle size={15} color="var(--text-muted)" />
                      )}
                      <span
                        style={{
                          fontSize: '0.8125rem',
                          color: isCurrent ? 'var(--text-primary)' : lesson.completed ? 'var(--text-secondary)' : 'var(--text-muted)',
                          fontWeight: isCurrent ? 600 : 400,
                          lineHeight: 1.3,
                        }}
                      >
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

export default LearningInterface;
