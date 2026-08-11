import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Plus, Trash2, GripVertical, ChevronDown, ChevronRight,
  BookOpen, Video, Code, FileText, CheckCircle2, Save, ArrowLeft, Check
} from 'lucide-react';
import { COURSES } from '../../data/mockCourses';

export default function AdminCourseContent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const course = COURSES.find(c => c.id === id) || COURSES[0];

  const [units, setUnits] = useState(course.units || []);
  const [selectedLesson, setSelectedLesson] = useState<any>(course.units?.[0]?.lessons?.[0] || null);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/admin/courses')}
            className="btn btn-ghost btn-sm"
            style={{ padding: 6 }}
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="badge badge-grey font-mono">{course.code}</span>
              <h1 className="text-display" style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>{course.title}</h1>
            </div>
            <p className="text-subhead" style={{ marginTop: 2 }}>Curriculum Structure & Lesson Content Editor</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={handleSave} className="btn btn-primary btn-sm flex items-center gap-2">
            {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Publish Changes</>}
          </button>
        </div>
      </header>

      {/* ── Editor Layout (2 Columns) ──────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Curriculum Hierarchy Tree */}
        <section className="card p-4 flex flex-col gap-4">
          <div className="flex justify-between items-center pb-3 border-b border-[var(--border)]">
            <h3 className="text-heading" style={{ fontSize: '1rem' }}>Curriculum Tree</h3>
            <button className="btn btn-secondary btn-sm" style={{ padding: '3px 8px', fontSize: '0.75rem' }}>
              <Plus size={13} /> Add Unit
            </button>
          </div>

          <div className="flex flex-col gap-3 overflow-y-auto" style={{ maxHeight: 600 }}>
            {units.map((unit, uIdx) => (
              <div key={unit.id || uIdx} className="card p-3 bg-[var(--bg-elevated)] border-[var(--border)]">
                <div className="flex items-center justify-between font-semibold text-body text-[var(--text-primary)] mb-2">
                  <span>Unit {uIdx + 1}: {unit.title}</span>
                </div>

                <div className="flex flex-col gap-1 pl-2 border-l border-[var(--border-light)]">
                  {(unit.lessons || []).map((lesson, lIdx) => {
                    const isSelected = selectedLesson?.id === lesson.id;
                    return (
                      <div
                        key={lesson.id || lIdx}
                        onClick={() => setSelectedLesson(lesson)}
                        className="p-2 rounded-md flex items-center justify-between text-caption cursor-pointer transition-colors"
                        style={{
                          background: isSelected ? 'rgba(57,168,65,0.15)' : 'transparent',
                          color: isSelected ? 'var(--accent-green)' : 'var(--text-secondary)',
                          fontWeight: isSelected ? 600 : 400,
                        }}
                      >
                        <span className="truncate">{lesson.title}</span>
                        <span className="badge badge-grey font-mono" style={{ fontSize: '0.625rem' }}>{lesson.type}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Right: Lesson Workspace Editor */}
        <section className="lg:col-span-2 card p-6 flex flex-col gap-5">
          {selectedLesson ? (
            <>
              <div className="border-b border-[var(--border)] pb-3 flex justify-between items-start">
                <div>
                  <span className="text-caption font-semibold text-[var(--text-muted)]">Editing Lesson</span>
                  <h2 className="text-title" style={{ fontSize: '1.25rem' }}>{selectedLesson.title}</h2>
                </div>
                <span className="badge badge-green">{selectedLesson.type}</span>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Lesson Title</label>
                  <input
                    type="text"
                    value={selectedLesson.title}
                    onChange={e => setSelectedLesson({ ...selectedLesson, title: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Content Type</label>
                    <select
                      value={selectedLesson.type}
                      onChange={e => setSelectedLesson({ ...selectedLesson, type: e.target.value })}
                      className="input-field"
                    >
                      <option value="code">Code Lab</option>
                      <option value="reading">Lecture Reading</option>
                      <option value="video">Video Stream</option>
                      <option value="quiz">Interactive Quiz</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Estimated Duration</label>
                    <input
                      type="text"
                      value={selectedLesson.duration || '20 min'}
                      onChange={e => setSelectedLesson({ ...selectedLesson, duration: e.target.value })}
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-label" style={{ color: 'var(--text-secondary)' }}>Markdown & Code Content</label>
                  <textarea
                    rows={12}
                    className="code-block w-full resize-none p-4"
                    style={{ outline: 'none' }}
                    defaultValue={`# ${selectedLesson.title}\n\nComprehensive architectural overview and core concepts.\n\n\`\`\`python\ndef initialize_pipeline():\n    print("Pipeline online.")\n\`\`\``}
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-[var(--text-muted)]">
              Select a lesson from the curriculum tree to edit its instructions and code.
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
