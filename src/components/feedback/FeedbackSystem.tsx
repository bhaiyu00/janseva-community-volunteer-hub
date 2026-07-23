import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FeedbackTicket } from '../../types';
import { MessageCircleQuestion, Plus, CheckCircle2, Clock, AlertCircle, X } from 'lucide-react';

export const FeedbackSystem: React.FC = () => {
  const { feedbackTickets, currentUser, submitFeedback, respondFeedback, t } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [type, setType] = useState<FeedbackTicket['type']>('Problem');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const canRespond = ['Admin', 'Super Admin', 'Coordinator'].includes(currentUser.role);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !desc) return;
    submitFeedback(type, title, desc);
    setTitle('');
    setDesc('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <MessageCircleQuestion className="w-6 h-6 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('feedback')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Submit field grievances, bug reports, feature suggestions, and track resolution status.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md shadow-sky-600/20 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Submit Ticket</span>
        </button>
      </div>

      {/* Tickets List */}
      <div className="space-y-4">
        {feedbackTickets.map(ticket => (
          <div 
            key={ticket.id}
            className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 rounded">
                  {ticket.type}
                </span>
                <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded ${
                  ticket.status === 'Resolved'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : ticket.status === 'Under Review'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                }`}>
                  {ticket.status}
                </span>
              </div>
              <span className="text-xs text-slate-400 font-mono">{ticket.date}</span>
            </div>

            <h3 className="text-base font-bold text-slate-900 dark:text-white">{ticket.title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{ticket.description}</p>

            {ticket.adminResponse && (
              <div className="p-3.5 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-xs">
                <p className="font-bold text-sky-900 dark:text-sky-200">Admin Response:</p>
                <p className="text-slate-700 dark:text-slate-300 italic mt-0.5">{ticket.adminResponse}</p>
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Submitted by {ticket.submittedBy}</span>

              {canRespond && ticket.status !== 'Resolved' && (
                <button
                  onClick={() => respondFeedback(ticket.id, 'Resolved', 'Grievance reviewed and resolved by Admin team.')}
                  className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all"
                >
                  Mark Resolved
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Submit Feedback */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Submit Grievance or Suggestion</h2>
              <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Ticket Type</label>
                <select
                  value={type}
                  onChange={e => setType(e.target.value as any)}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Problem">Problem / Grievance</option>
                  <option value="Suggestion">Suggestion</option>
                  <option value="Bug Report">Bug Report</option>
                  <option value="Idea">Idea</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Subject Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Brief summary of issue or idea..."
                  required
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Detailed Description</label>
                <textarea
                  rows={4}
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                  placeholder="Provide explicit details, dates, or recommendations..."
                  required
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                Submit Ticket
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
