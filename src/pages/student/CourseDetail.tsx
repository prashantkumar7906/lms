import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  BookOpen, Clock, FileText, ClipboardList, Play, Code2,
  ChevronDown, ChevronRight, User, Star, CheckCircle, ShieldCheck
} from 'lucide-react';
import { COURSES } from '../../data/mockCourses';

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('curriculum');
  const [expandedUnits, setExpandedUnits] = useState<string[]>(['u1', 'u2']);

  const course = COURSES.find(c => c.id === id) || COURSES[0];

  const toggleUnit = (unitId: string) => {
    setExpandedUnits(prev => 
      prev.includes(unitId) ? prev.filter(u => u !== unitId) : [...prev, unitId]
    );
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play size={14} className="text-[var(--accent-blue)]" />;
      case 'reading': return <BookOpen size={14} className="text-[var(--accent-green)]" />;
      case 'code': return <Code2 size={14} className="text-[var(--accent-purple)]" />;
      case 'assignment': return <FileText size={14} className="text-[var(--accent-orange)]" />;
      case 'assessment': return <ClipboardList size={14} className="text-[var(--accent-green)]" />;
      default: return <BookOpen size={14} />;
    }
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-5xl mx-auto pb-10">
      {/* ── Top Hero Card ─────────────────────────────────────────── */}
      <section className="card p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start">
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 'var(--radius-lg)',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            flexShrink: 0,
          }}
        >
          {course.icon || '🐍'}
        </div>

        <div className="flex flex-col gap-3 flex-1">
          <div className="flex items-center gap-2.5">
            <span className="badge badge-grey font-mono">{course.code}</span>
            <span className={course.status === 'completed' ? 'badge badge-green' : 'badge badge-blue'}>
              {course.status === 'completed' ? 'Completed' : 'In Progress'}
            </span>
            <span className="text-caption" style={{ color: 'var(--text-muted)' }}>{course.category}</span>
          </div>

          <h1 className="text-display" style={{ fontSize: '1.75rem', lineHeight: 1.2 }}>
            {course.title}
          </h1>
          <p className="text-body" style={{ color: 'var(--text-secondary)', maxWidth: '48rem', lineHeight: 1.6 }}>
            {course.description}
          </p>

          {/* Metric Chips */}
          <div className="flex flex-wrap gap-3 mt-2">
            <div className="flex items-center gap-2 text-caption p-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)]">
              <User size={14} color="var(--text-muted)" />
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{course.instructor}</span>
            </div>
            <div className="flex items-center gap-2 text-caption p-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)]">
              <Clock size={14} color="var(--text-muted)" />
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{course.totalHours} Hours</span>
            </div>
            <div className="flex items-center gap-2 text-caption p-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)]">
              <BookOpen size={14} color="var(--text-muted)" />
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{course.totalLessons} Lessons</span>
            </div>
            <div className="flex items-center gap-2 text-caption p-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)]">
              <ClipboardList size={14} color="var(--text-muted)" />
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{course.assessments} Quizzes</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Progress & Action Bar ──────────────────────────────────── */}
      <section className="card flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex-1 w-full flex flex-col gap-2">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-label" style={{ color: 'var(--text-muted)' }}>Current Progress</span>
              <div className="text-title" style={{ fontSize: '1.25rem' }}>{course.progress}% Completed</div>
            </div>
            <span className="text-caption" style={{ color: 'var(--text-muted)' }}>
              {course.completedLessons}/{course.totalLessons} Lessons Finished
            </span>
          </div>
          <div className="progress-track" style={{ height: 8 }}>
            <div className="progress-fill" style={{ width: `${course.progress}%` }} />
          </div>
        </div>

        <div className="w-full md:w-auto shrink-0">
          <button 
            onClick={() => navigate(`/student/learning/${course.id}`)}
            className="btn btn-primary btn-lg w-full"
          >
            <span>{course.status === 'completed' ? 'Review Course' : 'Continue Learning'}</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      {/* ── Tabbed Detail Navigation ───────────────────────────────── */}
      <section className="flex flex-col gap-4">
        <div className="flex border-b border-[var(--border)] overflow-x-auto">
          {['curriculum', 'overview', 'instructor', 'resources'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="btn btn-ghost"
              style={{
                borderRadius: 0,
                padding: '12px 20px',
                borderBottom: activeTab === tab ? '2px solid var(--accent-green)' : '2px solid transparent',
                color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-muted)',
                fontWeight: activeTab === tab ? 600 : 400,
                textTransform: 'capitalize',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab 1: Curriculum Accordion */}
        {activeTab === 'curriculum' && (
          <div className="flex flex-col gap-3">
            {(course.units || []).length > 0 ? (
              course.units.map((unit, idx) => (
                <div key={unit.id || idx} className="card p-0 overflow-hidden">
                  <button 
                    onClick={() => toggleUnit(unit.id)}
                    className="w-full flex items-center justify-between p-4 bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] transition-colors text-left"
                  >
                    <div>
                      <div className="text-caption" style={{ color: 'var(--text-muted)', fontWeight: 600 }}>
                        Unit {idx + 1}
                      </div>
                      <h3 className="text-heading" style={{ fontSize: '1rem', marginTop: 2 }}>
                        {unit.title}
                      </h3>
                    </div>
                    <ChevronDown
                      size={18}
                      color="var(--text-muted)"
                      style={{
                        transform: expandedUnits.includes(unit.id) ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>

                  {expandedUnits.includes(unit.id) && (
                    <div className="flex flex-col border-t border-[var(--border)] bg-[var(--bg-base)]">
                      {(unit.lessons || []).map((lesson, lIdx) => (
                        <div
                          key={lesson.id || lIdx}
                          onClick={() => navigate(`/student/learning/${course.id}`)}
                          className="flex items-center justify-between p-3.5 px-4 border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--bg-surface)] transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              style={{
                                width: 28,
                                height: 28,
                                borderRadius: '50%',
                                background: lesson.completed ? 'rgba(57,168,65,0.15)' : 'var(--bg-elevated)',
                                border: lesson.completed ? '1px solid var(--accent-green)' : '1px solid var(--border)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              {lesson.completed ? (
                                <CheckCircle size={14} color="var(--accent-green)" />
                              ) : (
                                getLessonIcon(lesson.type)
                              )}
                            </div>
                            <div>
                              <div
                                style={{
                                  fontSize: '0.875rem',
                                  fontWeight: 500,
                                  color: lesson.completed ? 'var(--text-secondary)' : 'var(--text-primary)',
                                }}
                                className="group-hover:text-[var(--accent-green)] transition-colors"
                              >
                                {lesson.title}
                              </div>
                              <div className="text-caption" style={{ color: 'var(--text-muted)' }}>
                                {lesson.type} · {lesson.duration || '15 min'}
                              </div>
                            </div>
                          </div>

                          {lesson.completed ? (
                            <span className="badge badge-green" style={{ fontSize: '0.625rem' }}>Done</span>
                          ) : (
                            <span className="text-caption" style={{ color: 'var(--text-muted)' }}>Start →</span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="card p-8 text-center text-[var(--text-muted)]">
                Curriculum syllabus is currently being finalized.
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Overview */}
        {activeTab === 'overview' && (
          <div className="card flex flex-col gap-6 p-6">
            <div>
              <h3 className="text-heading mb-2">About this Course</h3>
              <p className="text-body" style={{ lineHeight: 1.7 }}>
                {course.description} This curriculum is engineered to impart industrial-grade competence, covering foundational architecture through production patterns.
              </p>
            </div>
            <div>
              <h3 className="text-heading mb-3">Key Learning Outcomes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  'Master syntax, idioms, and data structures',
                  'Design modular, performant applications',
                  'Implement robust error handling and unit testing',
                  'Understand architectural patterns and system complexity',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-body">
                    <CheckCircle size={16} color="var(--accent-green)" style={{ marginTop: 3, flexShrink: 0 }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Instructor */}
        {activeTab === 'instructor' && (
          <div className="card flex flex-col md:flex-row gap-6 items-start p-6">
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                background: 'rgba(57,168,65,0.15)',
                border: '2px solid rgba(57,168,65,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: 'var(--accent-green)',
                flexShrink: 0,
              }}
            >
              {course.instructor.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <div>
              <h3 className="text-title" style={{ fontSize: '1.125rem', marginBottom: 2 }}>{course.instructor}</h3>
              <div className="text-caption" style={{ color: 'var(--text-muted)', marginBottom: 12 }}>{course.instructorTitle}</div>
              <p className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Faculty member with over a decade of enterprise software engineering and academic research experience. Dedicated to rigorous, real-world educational mentorship.
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: Resources */}
        {activeTab === 'resources' && (
          <div className="card p-8 text-center flex flex-col items-center justify-center">
            <FileText size={36} color="var(--text-muted)" style={{ marginBottom: 10 }} />
            <h3 className="text-heading mb-1">Course Materials</h3>
            <p className="text-body" style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
              All downloadable slides, lecture transcripts, and code starter repositories.
            </p>
            <button onClick={() => navigate('/student/resources')} className="btn btn-secondary btn-sm">
              Open Resource Library
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
