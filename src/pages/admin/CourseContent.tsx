import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, GripVertical, ChevronRight, ChevronDown, Video, FileText, HelpCircle, Save, X, Eye } from 'lucide-react';
import { COURSES } from '../../data/mockCourses';

export default function CourseContent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const course = COURSES.find(c => c.id === id) || COURSES[0];
  
  // Expanded state for units
  const [expandedUnits, setExpandedUnits] = useState<Record<string, boolean>>({
    'u1': true
  });
  
  const [selectedLesson, setSelectedLesson] = useState<any>(null);

  const toggleUnit = (unitId: string) => {
    setExpandedUnits(prev => ({
      ...prev,
      [unitId]: !prev[unitId]
    }));
  };

  const getIcon = (type: string) => {
    switch(type) {
      case 'video': return <Video size={16} className="text-blue-400" />;
      case 'reading': return <FileText size={16} className="text-green-400" />;
      case 'quiz': return <HelpCircle size={16} className="text-purple-400" />;
      default: return <FileText size={16} />;
    }
  };

  // Mock modules data structure
  const modules = [
    {
      id: 'u1',
      title: 'Module 1: Introduction',
      lessons: [
        { id: 'l1', title: 'Welcome to the Course', type: 'video', duration: '5 min' },
        { id: 'l2', title: 'Syllabus and Requirements', type: 'reading', duration: '10 min' },
        { id: 'l3', title: 'Initial Knowledge Check', type: 'quiz', duration: '15 min' }
      ]
    },
    {
      id: 'u2',
      title: 'Module 2: Core Concepts',
      lessons: [
        { id: 'l4', title: 'Fundamentals Overview', type: 'video', duration: '20 min' },
        { id: 'l5', title: 'Deep Dive: Mechanics', type: 'reading', duration: '30 min' }
      ]
    }
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      {/* Header */}
      <header className="bg-[var(--bg-surface)] border-b px-6 py-4 flex justify-between items-center shrink-0" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/admin/courses')} className="p-2 hover:bg-[var(--bg-elevated)] rounded-full transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="text-xs text-secondary font-mono mb-1">{course.code}</div>
            <h1 className="text-xl font-bold">{course.title} Content</h1>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-ghost flex items-center gap-2">
            <Eye size={18} /> Preview
          </button>
          <button className="btn btn-primary flex items-center gap-2">
            <Plus size={18} /> Add Unit
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Sidebar - Curriculum Tree */}
        <div className="w-1/3 min-w-[300px] border-r flex flex-col bg-[var(--bg-surface)]" style={{ borderColor: 'var(--border)' }}>
          <div className="p-4 border-b font-medium text-secondary" style={{ borderColor: 'var(--border)' }}>
            Curriculum Structure
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {modules.map((mod) => (
              <div key={mod.id} className="card bg-[var(--bg-base)] border border-[var(--border)] overflow-hidden">
                {/* Unit Header */}
                <div 
                  className="flex items-center gap-2 p-3 bg-[var(--bg-elevated)] cursor-pointer hover:bg-[var(--bg-hover)] transition-colors select-none"
                  onClick={() => toggleUnit(mod.id)}
                >
                  <GripVertical size={16} className="text-secondary cursor-grab opacity-50 hover:opacity-100" />
                  {expandedUnits[mod.id] ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  <span className="font-medium flex-1">{mod.title}</span>
                </div>
                
                {/* Lessons */}
                {expandedUnits[mod.id] && (
                  <div className="p-2 space-y-1">
                    {mod.lessons.map(lesson => (
                      <div 
                        key={lesson.id}
                        onClick={() => setSelectedLesson(lesson)}
                        className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors ${
                          selectedLesson?.id === lesson.id 
                            ? 'bg-[var(--accent-blue)]/10 text-primary' 
                            : 'hover:bg-[var(--bg-elevated)] text-secondary hover:text-primary'
                        }`}
                        style={{ borderLeft: selectedLesson?.id === lesson.id ? '3px solid var(--accent-blue)' : '3px solid transparent' }}
                      >
                        <GripVertical size={14} className="opacity-30 cursor-grab" />
                        {getIcon(lesson.type)}
                        <span className="text-sm truncate flex-1">{lesson.title}</span>
                        <span className="text-xs opacity-50">{lesson.duration}</span>
                      </div>
                    ))}
                    <button className="w-full text-left p-2.5 text-sm text-secondary hover:text-[var(--accent-blue)] flex items-center gap-2 transition-colors mt-2">
                      <Plus size={16} /> Add Lesson
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Content - Editor */}
        <div className="flex-1 bg-[var(--bg-base)] flex flex-col overflow-hidden">
          {selectedLesson ? (
            <div className="flex-1 flex flex-col animate-fade-in overflow-y-auto">
              <div className="p-8 max-w-4xl mx-auto w-full space-y-6">
                <div className="flex justify-between items-center border-b pb-4" style={{ borderColor: 'var(--border)' }}>
                  <h2 className="text-2xl font-bold">Edit Lesson</h2>
                  <div className="flex gap-2">
                    <button className="btn btn-ghost" onClick={() => setSelectedLesson(null)}>Cancel</button>
                    <button className="btn btn-primary flex items-center gap-2">
                      <Save size={18} /> Save Changes
                    </button>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-secondary">Lesson Title</label>
                    <input 
                      type="text" 
                      className="input-field w-full text-lg font-medium" 
                      defaultValue={selectedLesson.title} 
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-secondary">Content Type</label>
                      <select className="input-field w-full bg-[var(--bg-base)]" defaultValue={selectedLesson.type}>
                        <option value="video">Video Lecture</option>
                        <option value="reading">Reading Material</option>
                        <option value="quiz">Interactive Quiz</option>
                        <option value="assignment">Assignment</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-secondary">Estimated Duration</label>
                      <input 
                        type="text" 
                        className="input-field w-full" 
                        defaultValue={selectedLesson.duration} 
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <label className="block text-sm font-medium mb-1.5 text-secondary">Lesson Content</label>
                    <div className="border rounded-lg overflow-hidden flex flex-col" style={{ borderColor: 'var(--border)', minHeight: '400px' }}>
                      {/* Fake rich text toolbar */}
                      <div className="bg-[var(--bg-elevated)] p-2 border-b flex gap-2" style={{ borderColor: 'var(--border)' }}>
                        {['B', 'I', 'U', 'H1', 'H2', 'Link', 'Image'].map(tool => (
                          <button key={tool} className="px-3 py-1 text-sm rounded hover:bg-[var(--bg-hover)] text-secondary">
                            {tool}
                          </button>
                        ))}
                      </div>
                      <textarea 
                        className="flex-1 w-full p-4 bg-[var(--bg-base)] text-primary resize-none outline-none"
                        defaultValue="Enter your lesson content here. You can use markdown or the rich text editor to format your text, add images, and embed videos."
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-secondary p-8 text-center animate-fade-in">
              <div className="w-24 h-24 rounded-full bg-[var(--bg-elevated)] flex items-center justify-center mb-6">
                <FileText size={40} className="opacity-50" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Select a lesson to edit</h3>
              <p className="max-w-md">Choose a lesson from the curriculum outline on the left to edit its content, or click 'Add Unit' to create new sections.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
