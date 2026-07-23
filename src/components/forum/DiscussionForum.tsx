import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ForumTopic } from '../../types';
import { HelpCircle, ThumbsUp, MessageSquare, Pin, Plus, Search, X } from 'lucide-react';

export const DiscussionForum: React.FC = () => {
  const { forumTopics, currentUser, createForumTopic, upvoteForumTopic, t } = useApp();

  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<ForumTopic['category']>('Ideas');

  const categories = ['All', 'Questions', 'Suggestions', 'Ideas'];

  const filtered = forumTopics.filter(t => selectedCat === 'All' || t.category === selectedCat);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;
    createForumTopic({
      title,
      content,
      category,
      isPinned: false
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
            <HelpCircle className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('forum')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Propose community ideas, ask operational questions, and vote on field suggestions.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md shadow-indigo-600/20 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Discussion Topic</span>
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCat === cat
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Topics List */}
      <div className="space-y-4">
        {filtered.map(topic => {
          const isUpvotedByMe = topic.upvotes.includes(currentUser.id);

          return (
            <div 
              key={topic.id}
              className={`p-6 rounded-3xl border transition-all space-y-3 ${
                topic.isPinned 
                  ? 'bg-indigo-50/60 dark:bg-indigo-950/20 border-indigo-200/80 dark:border-indigo-900/60'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {topic.isPinned && (
                    <span className="px-2 py-0.5 text-[10px] font-black uppercase bg-indigo-600 text-white rounded flex items-center gap-1">
                      <Pin className="w-3 h-3" /> Pinned
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 rounded">
                    {topic.category}
                  </span>
                </div>
                <span className="text-xs text-slate-400 font-mono">{topic.createdAt}</span>
              </div>

              <h2 className="text-base font-bold text-slate-900 dark:text-white leading-snug">{topic.title}</h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{topic.content}</p>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <img src={topic.authorAvatar} alt={topic.authorName} className="w-6 h-6 rounded-lg object-cover" />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{topic.authorName}</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => upvoteForumTopic(topic.id)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-xl font-bold transition-colors ${
                      isUpvotedByMe ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300' : 'text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{topic.upvotes.length} Upvotes</span>
                  </button>

                  <span className="text-slate-400 font-medium flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5" /> {topic.repliesCount} Replies
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Create Forum Topic */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Start New Discussion Topic</h2>
              <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Topic Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Ideas for improving volunteer turnout in Pune"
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
                  <option value="Questions">Questions</option>
                  <option value="Suggestions">Suggestions</option>
                  <option value="Ideas">Ideas</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Elaborate Proposal / Query</label>
                <textarea
                  rows={4}
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  placeholder="Provide background context or suggestions for community review..."
                  required
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                Publish Topic
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
