import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AvailabilityStatus } from '../../types';
import { X, QrCode, MapPin, CheckCircle, Clock, Sparkles } from 'lucide-react';

export const DailyCheckInModal: React.FC = () => {
  const { 
    currentUser, 
    isCheckInModalOpen, 
    setIsCheckInModalOpen, 
    markDailyAttendance, 
    attendances,
    t 
  } = useApp();

  const [city, setCity] = useState(currentUser.city || 'Mumbai');
  const [availability, setAvailability] = useState<AvailabilityStatus>('Available');
  const [statusNote, setStatusNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isCheckInModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    markDailyAttendance(city, availability, statusNote || 'Active on field duties.', false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsCheckInModalOpen(false);
    }, 1500);
  };

  const todayAtt = attendances.filter(a => a.userId === currentUser.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-gradient-to-r from-sky-600 to-indigo-600 text-white">
          <div className="flex items-center gap-2.5">
            <QrCode className="w-6 h-6 text-amber-300" />
            <div>
              <h2 className="text-base font-bold">{t('dailyCheckIn')}</h2>
              <p className="text-xs text-sky-100">Member Attendance & Real-Time Availability</p>
            </div>
          </div>
          <button 
            onClick={() => setIsCheckInModalOpen(false)}
            className="p-1 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Attendance Marked!</h3>
            <p className="text-xs text-slate-500">Your status and location have been updated in the JanSeva live roster.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            
            {/* User Badge */}
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
              <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-xl object-cover" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">{currentUser.name}</p>
                <p className="text-[11px] text-sky-600 dark:text-sky-400 font-semibold">{currentUser.role} • {currentUser.email}</p>
              </div>
            </div>

            {/* Availability Options */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Today's Availability</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Available', 'Busy', 'Need Help', 'Traveling'] as AvailabilityStatus[]).map(status => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setAvailability(status)}
                    className={`p-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-between ${
                      availability === status
                        ? 'bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-600/20'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-400'
                    }`}
                  >
                    <span>{status}</span>
                    {availability === status && <CheckCircle className="w-4 h-4 text-white" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Current City */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Share Current City</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  placeholder="e.g. Mumbai, Pune, Delhi"
                  required
                  className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Status Note */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Add Today's Status Note</label>
              <input
                type="text"
                value={statusNote}
                onChange={e => setStatusNote(e.target.value)}
                placeholder="e.g. Available for Dadar food drive between 10am-2pm"
                className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>

            {/* Personal Digital QR Ticket */}
            <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200/80 dark:border-sky-800/80 flex items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-sky-800 dark:text-sky-300">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Physical Desk QR Pass</span>
                </div>
                <p className="text-[11px] text-sky-700/80 dark:text-sky-400">Show this code at event entrances for touchless scanning.</p>
                <p className="text-[10px] font-mono font-bold text-slate-500">{currentUser.qrCode}</p>
              </div>
              <div className="w-14 h-14 bg-white p-1 rounded-xl shadow-xs border border-slate-200 flex items-center justify-center shrink-0">
                <QrCode className="w-10 h-10 text-slate-900" />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-sky-600/20 active:scale-95 transition-all"
            >
              Confirm & Save Attendance
            </button>

            {/* Attendance History Preview */}
            {todayAtt.length > 0 && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">Your Attendance Log Today:</p>
                {todayAtt.map(att => (
                  <div key={att.id} className="text-[11px] text-slate-600 dark:text-slate-300 flex items-center justify-between py-0.5">
                    <span>{att.time} • {att.city} ({att.availability})</span>
                    <span className="text-emerald-600 font-bold">✓ Logged</span>
                  </div>
                ))}
              </div>
            )}

          </form>
        )}

      </div>
    </div>
  );
};
