import React, { useState } from 'react';
import { User, Mail, Phone, Calendar, BookOpen, Clock, Activity, Edit2 } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-5xl mx-auto pb-10">
      <header className="flex justify-between items-end">
        <h1 className="text-display font-semibold text-[var(--text-primary)]">Student Profile</h1>
        <button onClick={() => setIsEditing(!isEditing)} className="btn btn-secondary">
          <Edit2 className="w-4 h-4 mr-2" /> {isEditing ? 'Cancel Edit' : 'Edit Profile'}
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 delay-100">
        {/* Left Column - Avatar & Core Info */}
        <div className="flex flex-col gap-6 md:col-span-1">
          <section className="card flex flex-col items-center text-center p-8 gap-4">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-purple)] flex items-center justify-center text-4xl font-bold text-white shadow-lg border-4 border-[var(--bg-surface)]">
              {user?.name ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2) : 'ST'}
            </div>
            <div className="flex flex-col items-center gap-1">
              <h2 className="text-title font-bold text-[var(--text-primary)]">{user?.name || 'Student Name'}</h2>
              <span className="badge badge-blue mb-2">ID: {user?.studentId || 'STU001'}</span>
              <p className="text-sm text-[var(--text-secondary)]">{user?.program || 'MCA'}</p>
              <p className="text-xs text-[var(--text-muted)]">Semester {user?.semester || 3}</p>
            </div>
          </section>

          <section className="card flex flex-col gap-4">
            <h3 className="text-heading font-semibold border-b border-[var(--border)] pb-2">Learning Stats</h3>
            <div className="flex flex-col gap-4">
               <div className="flex justify-between items-center">
                 <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                   <Activity className="w-4 h-4" /> <span className="text-sm">Average Score</span>
                 </div>
                 <span className="font-semibold text-[var(--accent-green)]">92%</span>
               </div>
               <div className="flex justify-between items-center">
                 <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                   <BookOpen className="w-4 h-4" /> <span className="text-sm">Active Courses</span>
                 </div>
                 <span className="font-semibold">6</span>
               </div>
               <div className="flex justify-between items-center">
                 <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                   <Clock className="w-4 h-4" /> <span className="text-sm">Hours Learned</span>
                 </div>
                 <span className="font-semibold">142 hrs</span>
               </div>
            </div>
          </section>
        </div>

        {/* Right Column - Details */}
        <div className="flex flex-col gap-6 md:col-span-2">
          <section className="card flex flex-col gap-6 p-8">
            <h3 className="text-title font-semibold mb-2">Personal Information</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-[var(--text-secondary)] uppercase tracking-wider font-semibold flex items-center gap-2"><Mail className="w-3.5 h-3.5"/> Email Address</label>
                {isEditing ? (
                  <input type="email" defaultValue={user?.email} className="input-field" />
                ) : (
                  <p className="text-body font-medium">{user?.email}</p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-[var(--text-secondary)] uppercase tracking-wider font-semibold flex items-center gap-2"><Phone className="w-3.5 h-3.5"/> Phone Number</label>
                {isEditing ? (
                  <input type="tel" defaultValue="+1 (555) 123-4567" className="input-field" />
                ) : (
                  <p className="text-body font-medium">+1 (555) 123-4567</p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-[var(--text-secondary)] uppercase tracking-wider font-semibold flex items-center gap-2"><BookOpen className="w-3.5 h-3.5"/> Program</label>
                {isEditing ? (
                  <select className="input-field">
                    <option>B.S. Computer Science</option>
                    <option>B.A. Information Technology</option>
                  </select>
                ) : (
                  <p className="text-body font-medium">B.S. Computer Science</p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-[var(--text-secondary)] uppercase tracking-wider font-semibold flex items-center gap-2"><Calendar className="w-3.5 h-3.5"/> Join Date</label>
                <p className="text-body font-medium">August 15, 2023</p>
              </div>
            </div>

            {isEditing && (
              <div className="mt-4 pt-4 border-t border-[var(--border)] flex justify-end gap-3">
                <button onClick={() => setIsEditing(false)} className="btn btn-ghost">Cancel</button>
                <button onClick={() => setIsEditing(false)} className="btn btn-primary">Save Changes</button>
              </div>
            )}
          </section>

          <section className="card flex flex-col gap-4">
            <h3 className="text-title font-semibold mb-2">Account Settings</h3>
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center p-4 bg-[var(--bg-elevated)] rounded-lg border border-[var(--border)]">
                <div className="flex flex-col">
                  <span className="font-medium">Password & Security</span>
                  <span className="text-xs text-[var(--text-secondary)]">Update password and 2FA settings</span>
                </div>
                <button className="btn btn-secondary btn-sm">Manage</button>
              </div>
              <div className="flex justify-between items-center p-4 bg-[var(--bg-elevated)] rounded-lg border border-[var(--border)]">
                <div className="flex flex-col">
                  <span className="font-medium">Notification Preferences</span>
                  <span className="text-xs text-[var(--text-secondary)]">Manage email and push alerts</span>
                </div>
                <button className="btn btn-secondary btn-sm">Manage</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
