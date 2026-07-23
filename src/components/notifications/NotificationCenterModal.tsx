import React from 'react';
import { useApp } from '../../context/AppContext';
import { Bell, Check, Trash2, X, AlertTriangle, ShieldCheck, Megaphone } from 'lucide-react';

export const NotificationCenterModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { notifications, markNotificationRead, clearAllNotifications } = useApp();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 max-h-[85vh] flex flex-col justify-between">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-sky-600" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Notification Broadcast Center</h2>
          </div>
          <button onClick={onClose}><X className="w-5 h-5 text-slate-400" /></button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto space-y-2 py-2">
          {notifications.length === 0 ? (
            <p className="text-xs text-slate-400 italic text-center py-8">No notifications at the moment.</p>
          ) : (
            notifications.map(notif => (
              <div 
                key={notif.id}
                onClick={() => markNotificationRead(notif.id)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1 ${
                  notif.read 
                    ? 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-700/60'
                    : 'bg-sky-50/80 dark:bg-sky-950/40 border-sky-300 dark:border-sky-800 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {notif.type === 'urgent' && <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />}
                    {notif.type === 'announcement' && <Megaphone className="w-3.5 h-3.5 text-rose-500" />}
                    <span className="text-xs font-bold text-slate-900 dark:text-white">{notif.title}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{notif.date}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{notif.message}</p>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {notifications.length > 0 && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <button
              onClick={clearAllNotifications}
              className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear All Notifications
            </button>

            <button
              onClick={onClose}
              className="px-4 py-2 bg-sky-600 text-white font-bold text-xs rounded-xl"
            >
              Close
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
