import React from 'react';
import { useApp } from '../../context/AppContext';
import { printFormattedReport, exportToCSV } from '../../utils/exportUtils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BarChart3, Download, Users, CheckCircle2, Coins, Calendar, FileText } from 'lucide-react';

export const AnalyticsDashboard: React.FC = () => {
  const { users, tasks, donations, expenses, attendanceHistory, t } = useApp();

  // Data aggregations
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
  const pendingTasks = tasks.filter(t => t.status === 'Pending').length;

  const taskChartData = [
    { name: 'Completed', count: completedTasks },
    { name: 'In Progress', count: inProgressTasks },
    { name: 'Pending', count: pendingTasks }
  ];

  const roleCounts: { [role: string]: number } = {};
  users.forEach(u => {
    roleCounts[u.role] = (roleCounts[u.role] || 0) + 1;
  });

  const roleChartData = Object.keys(roleCounts).map(role => ({
    name: role,
    value: roleCounts[role]
  }));

  const COLORS = ['#0284c7', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  const handlePrintAnalytics = () => {
    const html = `
      <h3>Executive Summary</h3>
      <ul>
        <li><strong>Total Registered Community Network:</strong> ${users.length} members</li>
        <li><strong>Tasks Completed on Ground:</strong> ${completedTasks} / ${tasks.length} total tasks</li>
        <li><strong>Total Attendance Check-Ins Recorded:</strong> ${attendanceHistory.length}</li>
        <li><strong>Total Expenses Audited:</strong> ₹ ${expenses.reduce((s, e) => s + e.amount, 0).toLocaleString()}</li>
      </ul>
      <h3>Role Distribution Breakdown</h3>
      <table>
        <thead><tr><th>Role</th><th>Member Count</th></tr></thead>
        <tbody>
          ${roleChartData.map(r => `<tr><td>${r.name}</td><td>${r.value}</td></tr>`).join('')}
        </tbody>
      </table>
    `;
    printFormattedReport('JanSeva Platform Operations & Impact Report 2026', html);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('analytics')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time field metrics, volunteer engagement statistics, task completion rates, and financial reports.
          </p>
        </div>

        <button
          onClick={handlePrintAnalytics}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md transition-all self-start md:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Executive PDF Report</span>
        </button>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Network Size</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{users.length}</p>
          <p className="text-[11px] text-sky-600 font-semibold">Verified Volunteer Chapters</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tasks Completed</p>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{completedTasks} / {tasks.length}</p>
          <p className="text-[11px] text-slate-400 font-medium">Field Proof Uploaded</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Check-In Activity</p>
          <p className="text-2xl font-black text-sky-600 dark:text-sky-400">{attendanceHistory.length}</p>
          <p className="text-[11px] text-slate-400 font-medium">Member Daily Registrations</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Audited Expenses</p>
          <p className="text-2xl font-black text-amber-600 dark:text-amber-400">₹ {expenses.reduce((s, e) => s + e.amount, 0).toLocaleString()}</p>
          <p className="text-[11px] text-slate-400 font-medium">Vouchers Approved</p>
        </div>
      </div>

      {/* Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Task Progress Bar Chart */}
        <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Daily Task Status Breakdown
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taskChartData}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip />
                <Bar dataKey="count" fill="#0284c7" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Member Role Pie Chart */}
        <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Community Role Composition
          </h3>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={roleChartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {roleChartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
