import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Image as ImageIcon, Video, Tag, Search, Sparkles } from 'lucide-react';

export const MediaGallery: React.FC = () => {
  const { mediaGallery, t } = useApp();
  const [tagFilter, setTagFilter] = useState('All');

  const filtered = mediaGallery.filter(m => tagFilter === 'All' || m.tags.includes(tagFilter));

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ImageIcon className="w-6 h-6 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('mediaGallery')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Community drive photos, campaign videos, event albums, and tagged media archives.
          </p>
        </div>
      </div>

      {/* Tag Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'Mumbai', 'Pune', 'Trees', 'Volunteers', 'Medical'].map(tag => (
          <button
            key={tag}
            onClick={() => setTagFilter(tag)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              tagFilter === tag
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:bg-slate-100'
            }`}
          >
            #{tag}
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(media => (
          <div 
            key={media.id}
            className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-xs group"
          >
            <div className="relative h-48 overflow-hidden bg-slate-100">
              <img 
                src={media.url} 
                alt={media.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
              />
              <span className="absolute top-3 left-3 px-2 py-1 text-[9px] font-black uppercase bg-slate-900/80 text-white backdrop-blur-md rounded-lg">
                {media.album}
              </span>
            </div>

            <div className="p-4 space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{media.title}</h3>
              <p className="text-[11px] text-slate-400">Uploaded by {media.uploadedBy} on {media.date}</p>

              <div className="flex flex-wrap gap-1">
                {media.tags.map(t => (
                  <span key={t} className="text-[9px] font-medium text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950 px-2 py-0.5 rounded">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
