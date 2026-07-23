import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, X, Calendar, CheckSquare, Megaphone, Users, FileText, Scale, Stethoscope } from 'lucide-react';

export const UniversalSearchModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { tasks, events, announcements, users, documents, legalContacts, medicalDirectory, setActiveTab } = useApp();
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const matchedTasks = q ? tasks.filter(t => t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)) : [];
  const matchedEvents = q ? events.filter(e => e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q)) : [];
  const matchedAnnouncements = q ? announcements.filter(a => a.title.toLowerCase().includes(q) || a.content.toLowerCase().includes(q)) : [];
  const matchedUsers = q ? users.filter(u => u.name.toLowerCase().includes(q) || u.city.toLowerCase().includes(q) || u.skills.some(s => s.toLowerCase().includes(q))) : [];
  const matchedDocs = q ? documents.filter(d => d.title.toLowerCase().includes(q) || d.tags.some(t => t.toLowerCase().includes(q))) : [];
  const matchedLegal = q ? legalContacts.filter(l => l.name.toLowerCase().includes(q) || l.specialty.toLowerCase().includes(q)) : [];
  const matchedMedical = q ? medicalDirectory.filter(m => m.name.toLowerCase().includes(q) || m.city.toLowerCase().includes(q)) : [];

  const handleNavigate = (tab: any) => {
    setActiveTab(tab);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 max-h-[75vh] flex flex-col">
        
        {/* Search Field */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search tasks, events, notices, lawyers, doctors, documents..."
            className="w-full pl-12 pr-10 py-3 text-sm rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
          />
          <button onClick={onClose} className="absolute right-3 top-3 text-slate-400"><X className="w-5 h-5" /></button>
        </div>

        {/* Results Body */}
        <div className="flex-1 overflow-y-auto space-y-4 pt-2">
          {!q ? (
            <p className="text-xs text-slate-400 text-center py-8">Type keywords to search across the entire JanSeva platform.</p>
          ) : (
            <div className="space-y-4 text-xs">
              
              {/* Tasks */}
              {matchedTasks.length > 0 && (
                <div>
                  <p className="font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1"><CheckSquare className="w-3.5 h-3.5 text-sky-500" /> Tasks</p>
                  {matchedTasks.map(t => (
                    <div key={t.id} onClick={() => handleNavigate('tasks')} className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer flex justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">{t.title}</span>
                      <span className="text-sky-600">{t.status}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Events */}
              {matchedEvents.length > 0 && (
                <div>
                  <p className="font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-sky-500" /> Events</p>
                  {matchedEvents.map(e => (
                    <div key={e.id} onClick={() => handleNavigate('calendar')} className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer flex justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">{e.title}</span>
                      <span className="text-slate-400">{e.date}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Notices */}
              {matchedAnnouncements.length > 0 && (
                <div>
                  <p className="font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1"><Megaphone className="w-3.5 h-3.5 text-rose-500" /> Announcements</p>
                  {matchedAnnouncements.map(a => (
                    <div key={a.id} onClick={() => handleNavigate('announcements')} className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer flex justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">{a.title}</span>
                      <span className="text-rose-600">{a.category}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Contacts */}
              {matchedUsers.length > 0 && (
                <div>
                  <p className="font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1"><Users className="w-3.5 h-3.5 text-sky-500" /> Contacts</p>
                  {matchedUsers.map(u => (
                    <div key={u.id} onClick={() => handleNavigate('contacts')} className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer flex justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">{u.name} ({u.city})</span>
                      <span className="text-sky-600">{u.role}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Documents */}
              {matchedDocs.length > 0 && (
                <div>
                  <p className="font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1"><FileText className="w-3.5 h-3.5 text-amber-500" /> Documents</p>
                  {matchedDocs.map(d => (
                    <div key={d.id} onClick={() => handleNavigate('documents')} className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer flex justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">{d.title}</span>
                      <span className="text-amber-600">{d.category}</span>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
