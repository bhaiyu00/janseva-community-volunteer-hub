import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { VolunteerRequest } from '../../types';
import { HandHeart, Plus, MapPin, Users, PhoneCall, CheckCircle2, X } from 'lucide-react';

export const VolunteerManagement: React.FC = () => {
  const { volunteerRequests, currentUser, createVolunteerRequest, claimVolunteerRequest, users, t } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [roleNeeded, setRoleNeeded] = useState<VolunteerRequest['roleNeeded']>('Photographer');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [requiredCount, setRequiredCount] = useState(2);
  const [contactPerson, setContactPerson] = useState(currentUser.name);
  const [phone, setPhone] = useState(currentUser.phone || '+91 98000 00000');

  const canCreate = ['Admin', 'Super Admin', 'Coordinator'].includes(currentUser.role);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !desc) return;
    createVolunteerRequest({
      roleNeeded,
      title,
      description: desc,
      location,
      date: date || new Date().toISOString().split('T')[0],
      requiredCount,
      contactPerson,
      phone
    });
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
            <HandHeart className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('volunteerDesk')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Urgent community helper calls for photographers, drivers, designers, translators, lawyers, doctors, and logistics helpers.
          </p>
        </div>

        {canCreate && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md shadow-emerald-600/20 transition-all self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Create Volunteer Request</span>
          </button>
        )}
      </div>

      {/* Volunteer Calls List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {volunteerRequests.map(req => {
          const isClaimedByMe = req.helpersAssigned.includes(currentUser.id);
          const assignedUserObjects = users.filter(u => req.helpersAssigned.includes(u.id));

          return (
            <div 
              key={req.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 text-xs font-black uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-xl">
                    Need {req.roleNeeded}
                  </span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" /> {req.helpersAssigned.length} / {req.requiredCount} Joined
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">{req.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{req.description}</p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="truncate">{req.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <PhoneCall className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Contact: {req.contactPerson} ({req.phone})</span>
                  </div>
                </div>

                {/* Assigned Helpers Roster */}
                {assignedUserObjects.length > 0 && (
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 space-y-1.5">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Joined Volunteers:</p>
                    <div className="flex flex-wrap items-center gap-2">
                      {assignedUserObjects.map(u => (
                        <div key={u.id} className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px]">
                          <img src={u.avatar} alt={u.name} className="w-4 h-4 rounded-full object-cover" />
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{u.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* "I'll Help" CTA */}
              <button
                onClick={() => claimVolunteerRequest(req.id)}
                disabled={isClaimedByMe}
                className={`w-full py-3 rounded-2xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
                  isClaimedByMe
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 cursor-default'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 active:scale-95'
                }`}
              >
                <HandHeart className="w-4 h-4" />
                <span>{isClaimedByMe ? '✓ You Volunteered For This Drive' : t('illHelp')}</span>
              </button>

            </div>
          );
        })}
      </div>

      {/* Modal: Create Volunteer Request */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Create Urgent Volunteer Request</h2>
              <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Skill / Role Needed</label>
                  <select
                    value={roleNeeded}
                    onChange={e => setRoleNeeded(e.target.value as any)}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="Photographer">Photographer</option>
                    <option value="Driver">Driver</option>
                    <option value="Designer">Designer</option>
                    <option value="Translator">Translator</option>
                    <option value="Lawyer">Lawyer</option>
                    <option value="Doctor">Doctor</option>
                    <option value="General Helper">General Helper</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Volunteers Required</label>
                  <input
                    type="number"
                    min={1}
                    value={requiredCount}
                    onChange={e => setRequiredCount(Number(e.target.value))}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Request Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Need 2 Photographers for Health Camp Coverage"
                  required
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Description & Expectations</label>
                <textarea
                  rows={3}
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                  placeholder="Specify time, gear requirements, or tasks involved..."
                  required
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    placeholder="e.g. Dadar West Community Hall"
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Contact Phone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                Publish Volunteer Request
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
