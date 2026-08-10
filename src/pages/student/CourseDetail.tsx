import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Clock, FileText, ClipboardList, Play, Code2, ChevronDown, ChevronRight, User, Star } from 'lucide-react';
import { COURSES } from '../../data/mockCourses';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('curriculum');
  const [expandedUnits, setExpandedUnits] = useState<string[]>(['u-1']); // default expand first unit

  const course = COURSES.find(c => c.id === id) || COURSES[0];

  const toggleUnit = (unitId: string) => {
    setExpandedUnits(prev => 
      prev.includes(unitId) ? prev.filter(u => u !== unitId) : [...prev, unitId]
    );
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="w-4 h-4" />;
      case 'reading': return <BookOpen className="w-4 h-4" />;
      case 'code': return <Code2 className="w-4 h-4" />;
      case 'assignment': return <FileText className="w-4 h-4" />;
      case 'assessment': return <ClipboardList className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-5xl mx-auto pb-10">
      {/* Header */}
      <section className="card p-6 md:p-8 flex flex-col md:flex-row gap-8 items-start">
        <div className="w-24 h-24 md:w-32 md:h-32 bg-[var(--bg-elevated)] rounded-2xl flex items-center justify-center border border-[var(--border)] shrink-0">
          <BookOpen className="w-12 h-12 text-[var(--accent-blue)]" />
        </div>
        <div className="flex flex-col gap-4 flex-1">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3 mb-1">
              <span className="badge badge-grey font-mono">{course.code}</span>
              <span className={`badge ${course.status === 'completed' ? 'badge-green' : 'badge-blue'}`}>{course.status}</span>
            </div>
            <h1 className="text-display font-semibold text-[var(--text-primary)]">{course.title}</h1>
            <p className="text-body text-[var(--text-secondary)] max-w-3xl">{course.description}</p>
          </div>
          
          <div className="flex items-center gap-2 text-subhead">
            <div className="w-8 h-8 rounded-full bg-[var(--bg-elevated)] flex items-center justify-center border border-[var(--border)]">
              <User className="w-4 h-4 text-[var(--text-secondary)]" />
            </div>
            <span className="font-medium text-[var(--text-primary)]">{course.instructor}</span>
          </div>

          <div className="flex flex-wrap gap-4 mt-2">
            <div className="flex items-center gap-2 text-[var(--text-secondary)] bg-[var(--bg-elevated)] px-3 py-1.5 rounded-lg border border-[var(--border)]">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">42 Hours</span>
            </div>
            <div className="flex items-center gap-2 text-[var(--text-secondary)] bg-[var(--bg-elevated)] px-3 py-1.5 rounded-lg border border-[var(--border)]">
              <BookOpen className="w-4 h-4" />
              <span className="text-sm font-medium">{course.totalLessons} Lessons</span>
            </div>
            <div className="flex items-center gap-2 text-[var(--text-secondary)] bg-[var(--bg-elevated)] px-3 py-1.5 rounded-lg border border-[var(--border)]">
              <FileText className="w-4 h-4" />
              <span className="text-sm font-medium">5 Assignments</span>
            </div>
            <div className="flex items-center gap-2 text-[var(--text-secondary)] bg-[var(--bg-elevated)] px-3 py-1.5 rounded-lg border border-[var(--border)]">
              <ClipboardList className="w-4 h-4" />
              <span className="text-sm font-medium">2 Assessments</span>
            </div>
          </div>
        </div>
      </section>

      {/* Progress & Actions */}
      <section className="card flex flex-col md:flex-row gap-6 items-center justify-between delay-100">
        <div className="flex-1 w-full flex flex-col gap-2">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-caption text-[var(--text-secondary)] uppercase tracking-wider font-semibold">Your Progress</p>
              <h3 className="text-title font-semibold">{course.progress}% Completed</h3>
            </div>
            <span className="text-caption text-[var(--text-secondary)]">{course.completedLessons}/{course.totalLessons} Lessons</span>
          </div>
          <div className="w-full bg-[var(--bg-elevated)] h-3 rounded-full overflow-hidden border border-[var(--border)]">
            <div 
              className={`h-full rounded-full ${course.status === 'completed' ? 'bg-[var(--accent-green)]' : 'bg-[var(--accent-blue)]'}`} 
              style={{ width: `${course.progress}%` }}
            ></div>
          </div>
        </div>
        <div className="w-full md:w-auto shrink-0">
          <button 
            onClick={() => navigate(`/student/learning/${course.id}`)}
            className="btn btn-primary btn-lg w-full"
          >
            {course.status === 'completed' ? 'Review Course' : course.progress > 0 ? 'Continue Learning' : 'Start Learning'} 
            <ChevronRight className="w-5 h-5 ml-1" />
          </button>
        </div>
      </section>

      {/* Tabs */}
      <section className="flex flex-col gap-4 delay-150">
        <div className="flex border-b border-[var(--border)] overflow-x-auto hide-scrollbar">
          {['overview', 'curriculum', 'instructor', 'resources'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors capitalize ${activeTab === tab ? 'border-[var(--accent-blue)] text-[var(--accent-blue)]' : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="py-4">
          {activeTab === 'curriculum' && (
            <div className="flex flex-col gap-3">
              {course.units?.map((unit, idx) => (
                <div key={idx} className="card p-0 overflow-hidden border border-[var(--border)]">
                  <button 
                    onClick={() => toggleUnit(unit.id)}
                    className="w-full flex items-center justify-between p-4 bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] transition-colors"
                  >
                    <div className="flex flex-col items-start gap-1">
                      <span className="text-caption text-[var(--text-secondary)] font-medium">Unit {idx + 1}</span>
                      <h3 className="text-heading font-semibold text-left">{unit.title}</h3>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-[var(--text-secondary)] transition-transform ${expandedUnits.includes(unit.id) ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {expandedUnits.includes(unit.id) && (
                    <div className="flex flex-col border-t border-[var(--border)] bg-[var(--bg-base)]">
                      {unit.lessons?.map((lesson, lIdx) => (
                        <div key={lIdx} className="flex items-center justify-between p-4 border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--bg-surface)] transition-colors group cursor-pointer" onClick={() => navigate(`/student/learning/${course.id}?lesson=${lesson.id}`)}>
                          <div className="flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${lesson.completed ? 'bg-[var(--accent-green)]/10 text-[var(--accent-green)]' : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)]'}`}>
                              {getLessonIcon(lesson.type)}
                            </div>
                            <div className="flex flex-col">
                              <span className={`text-body font-medium group-hover:text-[var(--accent-blue)] transition-colors ${lesson.completed ? 'text-[var(--text-secondary)] line-through decoration-[var(--border)]' : 'text-[var(--text-primary)]'}`}>
                                {lesson.title}
                              </span>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-caption text-[var(--text-muted)] capitalize">{lesson.type}</span>
                                <span className="text-[10px] text-[var(--text-muted)]">•</span>
                                <span className="text-caption text-[var(--text-muted)]">{lesson.duration || '15 min'}</span>
                              </div>
                            </div>
                          </div>
                          {lesson.completed && <span className="badge badge-green text-[10px]">Done</span>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="card flex flex-col gap-6">
              <div>
                <h3 className="text-title font-semibold mb-3">About this course</h3>
                <p className="text-body text-[var(--text-secondary)] leading-relaxed">{course.description} This course is designed to take you from a complete beginner to a confident programmer. You will learn the fundamentals of programming using Python, one of the most popular and versatile programming languages in the world.</p>
              </div>
              <div>
                <h3 className="text-title font-semibold mb-3">What you will learn</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {['Understand basic programming concepts', 'Write clean and efficient Python code', 'Work with data structures like lists and dictionaries', 'Build real-world applications', 'Debug and troubleshoot code', 'Understand object-oriented programming'].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-body text-[var(--text-secondary)]">
                      <Star className="w-4 h-4 text-[var(--accent-orange)] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'instructor' && (
            <div className="card flex flex-col md:flex-row gap-6 items-start">
              <div className="w-24 h-24 rounded-full bg-[var(--bg-elevated)] flex items-center justify-center shrink-0 border border-[var(--border)] overflow-hidden">
                 <User className="w-12 h-12 text-[var(--text-secondary)]" />
              </div>
              <div className="flex flex-col gap-3">
                <div>
                  <h3 className="text-title font-semibold">{course.instructor}</h3>
                  <p className="text-subhead text-[var(--text-secondary)]">Senior Software Engineer & Educator</p>
                </div>
                <p className="text-body text-[var(--text-secondary)] leading-relaxed">
                  With over 10 years of industry experience and a passion for teaching, I have helped thousands of students master programming. My approach focuses on practical, real-world examples and hands-on coding exercises to ensure you truly understand the concepts.
                </p>
              </div>
            </div>
          )}
          
          {activeTab === 'resources' && (
            <div className="card text-center p-12">
              <FileText className="w-12 h-12 text-[var(--text-muted)] mx-auto mb-4" />
              <h3 className="text-heading font-medium mb-2">Course Resources</h3>
              <p className="text-body text-[var(--text-secondary)] mb-6">Downloadable materials will appear here once you enroll and start the course.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
