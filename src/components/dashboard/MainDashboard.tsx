import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Megaphone, 
  Calendar, 
  HandHeart, 
  Scale, 
  PhoneCall, 
  CloudSun, 
  CheckSquare, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Sparkles, 
  ShieldAlert, 
  Plus, 
  QrCode,
  Building2,
  Users
} from 'lucide-react';

export const MainDashboard: React.FC = () => {
  const { 
    currentUser, 
    announcements, 
    events, 
    volunteerRequests, 
    legalContacts, 
    tasks, 
    attendances, 
    posts, 
    claimVolunteerRequest, 
    setActiveTab, 
    setIsCheckInModalOpen,
    t 
  } = useApp();

  const [weatherCity] = useState(currentUser.city || 'Mumbai');

  // Filter items
  const urgentAnnouncements = announcements.filter(a => a.isUrgent);
  const todaysTasks = tasks.filter(t => t.assignedToId === currentUser.id || !t.assignedToId);
  const openVolunteerReqs = volunteerRequests.slice(0, 3);
  const upcomingEventsList = events.slice(0, 3);
  const userAttendanceToday = attendances.find(a => a.userId === currentUser.id && a.date === new Date().toISOString().split('T')[0]);

  // Simulated nearby facilities
  const nearbyFacilities = [
    { name: `${currentUser.city} Civic Emergency Care`, type: 'Medical Hospital', dist: '1.2 km', phone: '+91 22 2400 1100' },
    { name: 'District Legal Services Aid Desk', type: 'Legal Center', dist: '2.5 km', phone: '15100' },
    { name: 'JanSeva Community Relief Depot', type: 'Food & Supplies Hub', dist: '0.8 km', phone: '+91 98200 11223' }
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-700 via-indigo-700 to-teal-700 p-6 sm:p-8 text-white shadow-xl shadow-indigo-900/10">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-sky-100 border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>JanSeva Active Chapter • {currentUser.city}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Welcome back, {currentUser.name}!
            </h1>
            <p className="text-sky-100/90 text-xs sm:text-sm max-w-xl font-normal leading-relaxed">
              Logged in as <strong className="text-white underline decoration-sky-400">{currentUser.role}</strong>. Manage community check-ins, task assignments, volunteer calls, and legal aid resources.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setIsCheckInModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-white text-sky-800 hover:bg-sky-50 font-bold text-xs sm:text-sm rounded-2xl shadow-lg shadow-black/10 active:scale-95 transition-all"
            >
              <QrCode className="w-4 h-4 text-sky-600" />
              <span>{userAttendanceToday ? 'Update Attendance Status' : 'Mark Today\'s Check-In'}</span>
            </button>

            <button
              onClick={() => setActiveTab('volunteer')}
              className="flex items-center gap-2 px-4 py-2.5 bg-sky-900/60 hover:bg-sky-900/80 text-white font-bold text-xs sm:text-sm rounded-2xl border border-sky-400/30 transition-all"
            >
              <HandHeart className="w-4 h-4 text-teal-300" />
              <span>Volunteer Desk</span>
            </button>
          </div>
        </div>

        {/* Daily Attendance Banner inside Hero */}
        {userAttendanceToday && (
          <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Today's Status: <strong>{userAttendanceToday.availability}</strong> ({userAttendanceToday.city})</span>
            </div>
            <span className="text-sky-200 italic">"{userAttendanceToday.statusNote}"</span>
          </div>
        )}
      </div>

      {/* Grid Layout for Dashboard Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Urgent Announcements */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 rounded-xl">
                  <Megaphone className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">{t('todaysAnnouncements')}</h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Critical updates from Chapter Leaders & Admins</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveTab('announcements')}
                className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
              >
                View All <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {announcements.slice(0, 2).map(ann => (
                <div 
                  key={ann.id} 
                  className={`p-4 rounded-xl border transition-all ${
                    ann.isUrgent 
                      ? 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/50' 
                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                      ann.isUrgent ? 'bg-rose-600 text-white' : 'bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300'
                    }`}>
                      {ann.category}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">{ann.date}</span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 mt-2">
                    {ann.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                    {ann.content}
                  </p>
                  <div className="mt-2 text-[11px] text-slate-400 font-medium">
                    Posted by {ann.postedBy}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Urgent Volunteer Requests ("I'll Help" CTA) */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 rounded-xl">
                  <HandHeart className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">{t('volunteerRequests')}</h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Click "I'll Help" to join community operations</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveTab('volunteer')}
                className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
              >
                Volunteer Hub <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {openVolunteerReqs.map(req => {
                const isClaimed = req.helpersAssigned.includes(currentUser.id);
                return (
                  <div key={req.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 rounded-md">
                          Need {req.roleNeeded}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <Users className="w-3 h-3" /> {req.helpersAssigned.length}/{req.requiredCount} Joined
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">{req.title}</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">{req.description}</p>
                      <div className="text-[10px] text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 shrink-0 text-slate-400" />
                        <span className="truncate">{req.location}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => claimVolunteerRequest(req.id)}
                      disabled={isClaimed}
                      className={`mt-3 w-full py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                        isClaimed 
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 cursor-default' 
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20 active:scale-95'
                      }`}
                    >
                      <HandHeart className="w-3.5 h-3.5" />
                      <span>{isClaimed ? '✓ You Volunteered' : t('illHelp')}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Personal Tasks & Daily Task Board Snapshot */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 rounded-xl">
                  <CheckSquare className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">{t('personalTasks')}</h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Assigned duties and volunteer tasks</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveTab('tasks')}
                className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
              >
                Task Board <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2">
              {todaysTasks.length === 0 ? (
                <p className="text-xs text-slate-500 italic text-center py-4">No tasks assigned for today!</p>
              ) : (
                todaysTasks.slice(0, 3).map(tsk => (
                  <div key={tsk.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{tsk.title}</span>
                        <span className="px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wider bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded">
                          {tsk.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">{tsk.description}</p>
                    </div>

                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-lg shrink-0 ${
                      tsk.status === 'Completed' 
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' 
                        : tsk.status === 'In Progress'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                    }`}>
                      {tsk.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Right 1 Column (Widgets: Weather, Events, Emergency Contacts, Nearby Facilities) */}
        <div className="space-y-6">
          
          {/* Weather Widget */}
          <div className="bg-gradient-to-br from-sky-500 to-indigo-600 rounded-2xl p-5 text-white shadow-md space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CloudSun className="w-6 h-6 text-amber-300" />
                <div>
                  <h3 className="text-xs font-bold tracking-wider uppercase text-sky-100">{t('weather')}</h3>
                  <p className="text-sm font-black">{weatherCity}, India</p>
                </div>
              </div>
              <span className="text-2xl font-black">29°C</span>
            </div>
            <div className="flex items-center justify-between text-xs text-sky-100 border-t border-white/20 pt-2.5">
              <span>Partly Cloudy • Humidity 78%</span>
              <span className="font-semibold text-emerald-200">Monsoon Safe</span>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">{t('upcomingEvents')}</h3>
              </div>
              <button onClick={() => setActiveTab('calendar')} className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 hover:underline">
                Calendar →
              </button>
            </div>

            <div className="space-y-2.5">
              {upcomingEventsList.map(evt => (
                <div key={evt.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase">{evt.category}</span>
                    <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {evt.date}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{evt.title}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" /> {evt.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Latest Legal Aid Updates */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">{t('latestLegalUpdates')}</h3>
              </div>
              <button onClick={() => setActiveTab('legal')} className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 hover:underline">
                Legal Desk →
              </button>
            </div>

            <div className="space-y-2 text-xs">
              {legalContacts.slice(0, 2).map(leg => (
                <div key={leg.id} className="p-3 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 space-y-1">
                  <p className="font-bold text-slate-800 dark:text-slate-100">{leg.name}</p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">{leg.specialty}</p>
                  <p className="text-[10px] font-semibold text-amber-700 dark:text-amber-400 flex items-center gap-1">
                    <PhoneCall className="w-3 h-3" /> {leg.phone} ({leg.availability})
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Contacts & Nearby Facilities */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">{t('emergencyContacts')}</h3>
              </div>
            </div>

            <div className="space-y-2">
              {nearbyFacilities.map((fac, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 text-xs">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{fac.name}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{fac.type} • {fac.dist}</p>
                  </div>
                  <a 
                    href={`tel:${fac.phone}`} 
                    className="p-1.5 bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 rounded-lg hover:scale-105 transition-transform"
                    title={`Call ${fac.phone}`}
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
