import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Megaphone, Plus, AlertTriangle, Bell, ShieldAlert, X } from 'lucide-react';

export const AnnouncementSystem: React.FC = () => {
  const { announcements, currentUser, addAnnouncement, t } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'Important Notice' | 'Meeting Reminder' | 'Document Update' | 'Volunteer Requirement'>('Important Notice');
  const [isUrgent, setIsUrgent] = useState(false);

  const canPost = ['Admin', 'Super Admin', 'Coordinator', 'Lawyer'].includes(currentUser.role);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;
    addAnnouncement({
      title,
      content,
      category,
      postedBy: `${currentUser.name} (${currentUser.role})`,
      isUrgent
    });
    setTitle('');
    setContent('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-rose-600 dark:text-rose-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('announcements')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Official broadcasts, meeting reminders, policy updates, and emergency alerts.
          </p>
        </div>

        {canPost && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md shadow-rose-600/20 transition-all self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Post Notice</span>
          </button>
        )}
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {announcements.map(ann => (
          <div 
            key={ann.id}
            className={`p-6 rounded-3xl border transition-all space-y-3 ${
              ann.isUrgent 
                ? 'bg-rose-50/70 dark:bg-rose-950/20 border-rose-300 dark:border-rose-900/60 shadow-md shadow-rose-500/5' 
                : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-xs'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {ann.isUrgent && (
                  <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider bg-rose-600 text-white rounded-lg flex items-center gap-1 animate-pulse">
                    <ShieldAlert className="w-3.5 h-3.5" /> URGENT ALERT
                  </span>
                )}
                <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 rounded-lg">
                  {ann.category}
                </span>
              </div>
              <span className="text-xs text-slate-400 font-mono">{ann.date}</span>
            </div>

            <h2 className="text-base font-bold text-slate-900 dark:text-white leading-snug">{ann.title}</h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{ann.content}</p>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Posted by {ann.postedBy}</span>
              <span className="text-emerald-600 font-semibold flex items-center gap-1">
                <Bell className="w-3.5 h-3.5" /> Broadcast Sent
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Post Announcement */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Post Official Notice</h2>
              <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Notice Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Emergency Monsoon Ration Distribution"
                  required
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Category</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as any)}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Important Notice">Important Notice</option>
                  <option value="Meeting Reminder">Meeting Reminder</option>
                  <option value="Document Update">Document Update</option>
                  <option value="Volunteer Requirement">Volunteer Requirement</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Notice Content</label>
                <textarea
                  rows={4}
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  placeholder="Explicit details, instructions, locations, timings..."
                  required
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900">
                <input
                  type="checkbox"
                  id="urgentChk"
                  checked={isUrgent}
                  onChange={e => setIsUrgent(e.target.checked)}
                  className="w-4 h-4 text-rose-600 rounded"
                />
                <label htmlFor="urgentChk" className="text-xs font-bold text-rose-800 dark:text-rose-300 cursor-pointer">
                  Mark as URGENT BROADCAST (Pushes immediate toast alert to all members)
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                Broadcast Announcement
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
