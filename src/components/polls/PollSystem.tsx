import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Vote, Plus, CheckCircle, BarChart, EyeOff, X } from 'lucide-react';

export const PollSystem: React.FC = () => {
  const { polls, currentUser, createPoll, votePoll, t } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState<string[]>(['', '']);
  const [isAnonymous, setIsAnonymous] = useState(false);

  const handleAddOption = () => {
    if (options.length < 5) setOptions([...options, '']);
  };

  const handleOptionChange = (index: number, val: string) => {
    const updated = [...options];
    updated[index] = val;
    setOptions(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validOpts = options.filter(o => o.trim() !== '');
    if (!question || validOpts.length < 2) return;
    createPoll(question, validOpts, isAnonymous);
    setQuestion('');
    setOptions(['', '']);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Vote className="w-6 h-6 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('polls')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Democratic decision-making for upcoming workshops, drive locations, and community preferences.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md shadow-sky-600/20 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create Poll</span>
        </button>
      </div>

      {/* Poll Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {polls.map(poll => {
          const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes.length, 0);

          return (
            <div 
              key={poll.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 font-mono">Created by {poll.createdBy}</span>
                  {poll.isAnonymous && (
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded">
                      <EyeOff className="w-3 h-3" /> Anonymous Poll
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">{poll.question}</h3>

                {/* Poll Options */}
                <div className="space-y-2 pt-2">
                  {poll.options.map(opt => {
                    const hasVotedThis = opt.votes.includes(currentUser.id);
                    const percentage = totalVotes > 0 ? Math.round((opt.votes.length / totalVotes) * 100) : 0;

                    return (
                      <button
                        key={opt.id}
                        onClick={() => votePoll(poll.id, opt.id)}
                        className={`w-full text-left p-3 rounded-2xl border transition-all relative overflow-hidden group ${
                          hasVotedThis
                            ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-400 text-sky-900 dark:text-sky-200 font-bold'
                            : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-sky-300'
                        }`}
                      >
                        {/* Progress Bar Fill */}
                        <div 
                          className="absolute inset-y-0 left-0 bg-sky-100/60 dark:bg-sky-900/30 transition-all duration-500 pointer-events-none"
                          style={{ width: `${percentage}%` }}
                        />

                        <div className="relative z-10 flex items-center justify-between text-xs">
                          <span className="flex items-center gap-2">
                            {hasVotedThis && <CheckCircle className="w-3.5 h-3.5 text-sky-600 shrink-0" />}
                            <span>{opt.text}</span>
                          </span>
                          <span className="font-bold text-slate-500 dark:text-slate-400">{percentage}% ({opt.votes.length})</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
                <span>Total Votes: {totalVotes}</span>
                <span className="text-sky-600 dark:text-sky-400 font-bold">Click option to vote</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Create Poll */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Create Community Poll</h2>
              <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Poll Question</label>
                <input
                  type="text"
                  value={question}
                  onChange={e => setQuestion(e.target.value)}
                  placeholder="e.g. Which city should host the next Legal Aid Camp?"
                  required
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Options</label>
                {options.map((opt, idx) => (
                  <input
                    key={idx}
                    type="text"
                    value={opt}
                    onChange={e => handleOptionChange(idx, e.target.value)}
                    placeholder={`Option ${idx + 1}`}
                    required={idx < 2}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                ))}
                {options.length < 5 && (
                  <button
                    type="button"
                    onClick={handleAddOption}
                    className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    + Add Another Option
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="anonPoll"
                  checked={isAnonymous}
                  onChange={e => setIsAnonymous(e.target.checked)}
                  className="w-4 h-4 text-sky-600 rounded"
                />
                <label htmlFor="anonPoll" className="text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                  Keep voting anonymous
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                Launch Poll
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
