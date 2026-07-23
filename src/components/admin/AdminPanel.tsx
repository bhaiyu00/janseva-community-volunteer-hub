import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { ShieldCheck, Users, Lock, Settings, CheckCircle2, UserX, UserCheck, Key, ShieldAlert } from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const { users, updateUserRole, toggleUserVerification, auditLogs, currentUser, t } = useApp();

  const [activeTab, setActiveTab] = useState<'Users' | 'Roles' | 'Audit' | 'Settings'>('Users');

  const canAccessAdmin = ['Admin', 'Super Admin'].includes(currentUser.role);

  if (!canAccessAdmin) {
    return (
      <div className="max-w-xl mx-auto my-12 p-8 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 rounded-3xl text-center space-y-3">
        <ShieldAlert className="w-12 h-12 text-rose-600 mx-auto" />
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Restricted Access</h2>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          The Admin Control Center requires Admin or Super Admin administrative clearance. Switch role in top header menu to test Admin features.
        </p>
      </div>
    );
  }

  const rolePermissionsList: { role: UserRole; desc: string; access: string[] }[] = [
    { role: 'Member', desc: 'Standard community volunteer', access: ['Daily Check-in', 'View Calendar', 'Community Feed', 'Submit Feedback', 'View Resources'] },
    { role: 'Volunteer', desc: 'Active field worker', access: ['Accept/Complete Tasks', 'Upload Proofs', 'Join Volunteer Drives', 'Forum Participation'] },
    { role: 'Coordinator', desc: 'Regional operations manager', access: ['Create Tasks', 'Post Announcements', 'Approve Attendance', 'Manage Inventory'] },
    { role: 'Lawyer', desc: 'Legal advocate volunteer', access: ['Legal Directory Listing', 'Consultation Desk', 'Draft Handbooks'] },
    { role: 'Medical Volunteer', desc: 'Healthcare responder', access: ['Medical Triage', 'Emergency Roster', 'Health Camp Coordination'] },
    { role: 'Admin', desc: 'Full chapter administrator', access: ['User Management', 'Financial Audits', 'Broadcast Alerts', 'Analytics'] },
    { role: 'Super Admin', desc: 'System owner', access: ['All Permissions', 'System Settings', 'Security Logs', 'Role Configuration'] }
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('adminPanel')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            User role-based access control (RBAC), verification badges, security audit logs, and system preferences.
          </p>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800">
        {(['Users', 'Roles', 'Audit', 'Settings'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all ${
              activeTab === tab
                ? 'border-sky-600 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab 1: User Roster & Role Assignments */}
      {activeTab === 'Users' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Registered Network Members ({users.length})
            </h3>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {users.map(u => (
              <div key={u.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={u.avatar} alt={u.name} className="w-10 h-10 rounded-2xl object-cover ring-1 ring-slate-200" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-900 dark:text-white">{u.name}</span>
                      {u.verified && <ShieldCheck className="w-4 h-4 text-sky-500 fill-sky-500/20" />}
                    </div>
                    <p className="text-[11px] text-slate-400">{u.email} • {u.city}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* Role Selector */}
                  <select
                    value={u.role}
                    onChange={e => updateUserRole(u.id, e.target.value as UserRole)}
                    className="px-3 py-1.5 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="Member">Member</option>
                    <option value="Volunteer">Volunteer</option>
                    <option value="Coordinator">Coordinator</option>
                    <option value="Lawyer">Lawyer</option>
                    <option value="Medical Volunteer">Medical Volunteer</option>
                    <option value="Admin">Admin</option>
                    <option value="Super Admin">Super Admin</option>
                  </select>

                  {/* Verification Toggle */}
                  <button
                    onClick={() => toggleUserVerification(u.id)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1 ${
                      u.verified
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {u.verified ? <UserCheck className="w-3.5 h-3.5" /> : <UserX className="w-3.5 h-3.5" />}
                    <span>{u.verified ? 'Verified' : 'Verify'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Role Permissions Table */}
      {activeTab === 'Roles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rolePermissionsList.map((item, idx) => (
            <div key={idx} className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
              <div>
                <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 rounded">
                  {item.role}
                </span>
                <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
              </div>

              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Granted Privileges:</p>
                <div className="flex flex-wrap gap-1">
                  {item.access.map(acc => (
                    <span key={acc} className="text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded">
                      ✓ {acc}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Security & Audit Logs */}
      {activeTab === 'Audit' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              System Audit Trail
            </h3>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {auditLogs.map(log => (
              <div key={log.id} className="p-4 flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{log.action}</p>
                  <p className="text-[11px] text-slate-500">{log.target} • Performed by {log.actor}</p>
                </div>
                <span className="text-[10px] font-mono text-slate-400">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: System Settings */}
      {activeTab === 'Settings' && (
        <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6 max-w-xl">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            System & Security Configuration
          </h3>

          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Require Admin Verification for Volunteer Proofs</p>
                <p className="text-[10px] text-slate-400">Task proofs must be approved before granting points</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-sky-600 rounded" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Enable Multi-Language Auto Translation</p>
                <p className="text-[10px] text-slate-400">Supports EN, HI, MR, BN, TA, ES</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-sky-600 rounded" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Emergency Broadcast SMS Gateways</p>
                <p className="text-[10px] text-slate-400">Push high priority announcements via SMS alerts</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-sky-600 rounded" />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
