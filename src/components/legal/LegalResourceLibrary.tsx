import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Scale, PhoneCall, Mail, Search, BookOpen, ShieldCheck, FileText } from 'lucide-react';

export const LegalResourceLibrary: React.FC = () => {
  const { legalContacts, t } = useApp();
  const [search, setSearch] = useState('');

  const filtered = legalContacts.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.specialty.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase())
  );

  const legalRightsGuide = [
    { title: 'Right to Free Legal Aid (Article 39A)', desc: 'State guarantees free legal assistance to low-income citizens and vulnerable groups in any judicial proceeding.' },
    { title: 'Labor & Wage Protection Rights', desc: 'Employers cannot withhold earned compensation. Immediate dispute filing available at District Labor Commissioner office.' },
    { title: 'Police Assistance & Zero FIR Guidelines', desc: 'A Zero FIR can be lodged at any police station regardless of jurisdiction location.' },
    { title: 'Women & Domestic Safety Protection', desc: 'Complaints can be lodged via 181 National Women Helpline or direct legal advocacy cell.' }
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Scale className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('legalHelp')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Constitutional rights handbook, FAQs, contact directory for free legal aid, and advocate consultation roster.
          </p>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search lawyers, city, specialty..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Know Your Rights Cards */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-amber-600" /> Fundamental Rights & FAQs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {legalRightsGuide.map((g, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" /> {g.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Legal Aid Contact Directory */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <Scale className="w-4 h-4 text-amber-600" /> Legal Aid Roster & Emergency Helplines
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filtered.map(item => (
            <div key={item.id} className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
              <div>
                <span className="px-2 py-0.5 text-[9px] font-bold uppercase bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 rounded">
                  {item.isVolunteer ? 'Volunteer Lawyer' : 'Government Cell'}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1.5">{item.name}</h3>
                <p className="text-xs text-slate-500 font-medium">{item.specialty}</p>
              </div>

              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                <p className="flex items-center gap-1.5"><PhoneCall className="w-3.5 h-3.5 text-slate-400" /> {item.phone}</p>
                <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-400" /> {item.email}</p>
                <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 mt-1">Hours: {item.availability}</p>
              </div>

              <a
                href={`tel:${item.phone}`}
                className="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call Legal Aid</span>
              </a>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
