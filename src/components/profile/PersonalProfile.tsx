import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, MapPin, Languages, Phone, Mail, Award, Calendar, CheckCircle2, ShieldCheck, Edit3, Save } from 'lucide-react';

export const PersonalProfile: React.FC = () => {
  const { currentUser, setCurrentUser, attendanceHistory, tasks, t } = useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser.name);
  const [city, setCity] = useState(currentUser.city);
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [skills, setSkills] = useState(currentUser.skills.join(', '));
  const [languages, setLanguages] = useState(currentUser.languages.join(', '));

  const myTasks = tasks.filter(tk => tk.assignedToName === currentUser.name || tk.assignedToId === currentUser.id);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser({
      ...currentUser,
      name,
      city,
      phone,
      skills: skills.split(',').map(s => s.trim()).filter(Boolean),
      languages: languages.split(',').map(l => l.trim()).filter(Boolean)
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Main Profile Header */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-20 h-20 rounded-3xl object-cover ring-4 ring-sky-100 dark:ring-sky-950 shadow-md" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black text-slate-900 dark:text-white">{currentUser.name}</h1>
                {currentUser.verified && <ShieldCheck className="w-5 h-5 text-sky-500 fill-sky-500/20" />}
              </div>
              <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 rounded-md">
                {currentUser.role}
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {currentUser.city}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-2xl transition-all"
          >
            <Edit3 className="w-4 h-4" />
            <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
          </button>
        </div>

        {/* Edit Form OR View Details */}
        {isEditing ? (
          <form onSubmit={handleSave} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Languages (comma separated)</label>
                <input
                  type="text"
                  value={languages}
                  onChange={e => setLanguages(e.target.value)}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Skills (comma separated)</label>
              <input
                type="text"
                value={skills}
                onChange={e => setSkills(e.target.value)}
                className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </form>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div>
              <p className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Languages</p>
              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1">{currentUser.languages.join(', ')}</p>
            </div>
            <div>
              <p className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Skills</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {currentUser.skills.map(s => (
                  <span key={s} className="px-2 py-0.5 text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Contact</p>
              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1">{currentUser.email}</p>
            </div>
          </div>
        )}

      </div>

      {/* Badges & Achievements */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-500" /> Community Honor Badges
        </h2>
        <div className="flex flex-wrap gap-3">
          {currentUser.badges.map(b => (
            <div key={b} className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 flex items-center gap-2.5">
              <span className="text-xl">🏅</span>
              <div>
                <p className="text-xs font-extrabold text-amber-900 dark:text-amber-200">{b}</p>
                <p className="text-[10px] text-amber-700/80 dark:text-amber-400/80">Active Volunteer Recognition</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Attendance & Assigned Tasks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Attendance Log */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Calendar className="w-4 h-4 text-sky-600" /> Attendance Log ({attendanceHistory.length})
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs max-h-56 overflow-y-auto">
            {attendanceHistory.map(att => (
              <div key={att.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{att.date}</p>
                  <p className="text-[10px] text-slate-400">{att.city} • {att.availability}</p>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded">
                  Present
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Assigned Field Tasks */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky-600" /> My Assigned Tasks ({myTasks.length})
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs max-h-56 overflow-y-auto">
            {myTasks.map(tk => (
              <div key={tk.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{tk.title}</p>
                  <p className="text-[10px] text-slate-400">{tk.category}</p>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-bold bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 rounded">
                  {tk.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
