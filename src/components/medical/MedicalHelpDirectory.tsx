import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Stethoscope, PhoneCall, MapPin, HeartPulse, Search, ShieldAlert } from 'lucide-react';

export const MedicalHelpDirectory: React.FC = () => {
  const { medicalDirectory, t } = useApp();
  const [search, setSearch] = useState('');

  const filtered = medicalDirectory.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    m.city.toLowerCase().includes(search.toLowerCase()) ||
    m.address.toLowerCase().includes(search.toLowerCase())
  );

  const firstAidTips = [
    { title: 'Heatstroke & Dehydration Triage', desc: 'Move person to shade, elevate feet 12 inches, administer oral rehydration salts (ORS) in sip volumes.' },
    { title: 'Wound Disinfection Protocol', desc: 'Rinse with clean running water for 3 minutes. Apply sterile gauze pressure bandage. Seek medical triage.' },
    { title: 'Monsoon Fever & Dengue Prevention', desc: 'Ensure water storage is covered. Seek immediate CBC blood count test if high fever persists > 48 hrs.' }
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Stethoscope className="w-6 h-6 text-rose-600 dark:text-rose-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('medicalHelp')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Volunteer doctors, emergency hospitals, first aid protocols, and 24x7 ambulance helpline numbers.
          </p>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search doctors, hospital, city..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
          />
        </div>
      </div>

      {/* First Aid Guidelines */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <HeartPulse className="w-4 h-4 text-rose-600" /> First Aid Field Operating Manual
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {firstAidTips.map((tip, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/50 space-y-1">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-600 shrink-0" /> {tip.title}
              </h3>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Medical Directory List */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <Stethoscope className="w-4 h-4 text-rose-600" /> Medical Roster & Emergency Hospital Directory
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filtered.map(med => (
            <div key={med.id} className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 text-[9px] font-bold uppercase bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 rounded">
                  {med.type}
                </span>
                {med.emergency24x7 && (
                  <span className="px-2 py-0.5 text-[9px] font-black uppercase bg-emerald-600 text-white rounded animate-pulse">
                    24x7 Emergency
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{med.name}</h3>
                {med.specialty && <p className="text-xs text-slate-500 font-medium">{med.specialty}</p>}
              </div>

              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {med.address}, {med.city}</p>
                <p className="flex items-center gap-1.5 font-bold text-rose-600 dark:text-rose-400"><PhoneCall className="w-3.5 h-3.5" /> {med.phone}</p>
              </div>

              <a
                href={`tel:${med.phone}`}
                className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call Emergency Helpline</span>
              </a>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
