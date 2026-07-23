import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Search, MapPin, Languages, Award, ShieldCheck, MessageSquare } from 'lucide-react';

export const ContactsDirectory: React.FC = () => {
  const { users, setActiveTab, t } = useApp();

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const filteredUsers = users.filter(u => {
    const searchLower = search.toLowerCase();
    const nameMatch = u.name.toLowerCase().includes(searchLower);
    const cityMatch = u.city.toLowerCase().includes(searchLower);
    const skillMatch = u.skills.some(s => s.toLowerCase().includes(searchLower));
    const langMatch = u.languages.some(l => l.toLowerCase().includes(searchLower));
    const roleMatch = roleFilter === 'All' || u.role === roleFilter;

    return (nameMatch || cityMatch || skillMatch || langMatch) && roleMatch;
  });

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('contacts')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Search chapter leaders, volunteer lawyers, medical responders, and community members by city, skills, or language.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value)}
            className="px-3 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
          >
            <option value="All">All Roles</option>
            <option value="Member">Member</option>
            <option value="Volunteer">Volunteer</option>
            <option value="Coordinator">Coordinator</option>
            <option value="Lawyer">Lawyer</option>
            <option value="Medical Volunteer">Medical Volunteer</option>
            <option value="Admin">Admin</option>
            <option value="Super Admin">Super Admin</option>
          </select>

          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search name, city, skill, language..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.map(u => (
          <div 
            key={u.id}
            className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4 hover:border-sky-400 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img src={u.avatar} alt={u.name} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-slate-100 dark:ring-slate-800" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{u.name}</h3>
                    {u.verified && <ShieldCheck className="w-4 h-4 text-sky-500 fill-sky-500/20" />}
                  </div>
                  <span className="px-2 py-0.5 text-[9px] font-bold uppercase bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 rounded">
                    {u.role}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>City: <strong>{u.city}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Languages className="w-3.5 h-3.5 text-slate-400" />
                  <span>Languages: {u.languages.join(', ')}</span>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Key Skills:</p>
                <div className="flex flex-wrap gap-1">
                  {u.skills.map(s => (
                    <span key={s} className="text-[10px] font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Badges:</p>
                <div className="flex flex-wrap gap-1">
                  {u.badges.map(b => (
                    <span key={b} className="text-[9px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-md border border-amber-200 dark:border-amber-900">
                      🏅 {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('chat')}
              className="w-full py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Direct Message</span>
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};
