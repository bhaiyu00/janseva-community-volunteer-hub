import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  UserPlus,
  LogOut,
  MessageSquare, 
  CheckSquare, 
  Calendar, 
  Rss, 
  Megaphone, 
  HandHeart, 
  FileText, 
  Scale, 
  Stethoscope, 
  Users, 
  MessagesSquare, 
  HelpCircle, 
  Vote, 
  MessageCircleQuestion, 
  Boxes, 
  Coins, 
  Image, 
  GraduationCap, 
  BarChart3, 
  ShieldAlert,
  QrCode
} from 'lucide-react';

interface SidebarProps {
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen }) => {
  const { activeTab, setActiveTab, currentUser, tasks, announcements, volunteerRequests, feedbackTickets } = useApp();

  const openTasksCount = tasks.filter(t => t.status === 'Open').length;
  const openVolReqsCount = volunteerRequests.filter(v => v.helpersAssigned.length < v.requiredCount).length;
  const pendingFeedbackCount = feedbackTickets.filter(f => f.status === 'Pending').length;

  const navigationGroups = [
    {
      title: 'MAIN',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'auth', label: 'Newcomer Portal', icon: UserPlus },
        { id: 'dailyCheckIn', label: 'Daily Check-In', icon: QrCode },
        { id: 'feed', label: 'Community Feed', icon: Rss },
        { id: 'announcements', label: 'Announcements', icon: Megaphone, badge: announcements.length }
      ]
    },
    {
      title: 'VOLUNTEER & TASKS',
      items: [
        { id: 'tasks', label: 'Task Board', icon: CheckSquare, badge: openTasksCount > 0 ? openTasksCount : undefined },
        { id: 'volunteer', label: 'Volunteer Management', icon: HandHeart, badge: openVolReqsCount > 0 ? openVolReqsCount : undefined },
        { id: 'calendar', label: 'Event Calendar', icon: Calendar }
      ]
    },
    {
      title: 'HELP & DIRECTORIES',
      items: [
        { id: 'legal', label: 'Legal Resource Library', icon: Scale },
        { id: 'medical', label: 'Medical Help Directory', icon: Stethoscope },
        { id: 'contacts', label: 'Contacts Directory', icon: Users },
        { id: 'documents', label: 'Document Center', icon: FileText }
      ]
    },
    {
      title: 'ENGAGEMENT & COMMUNITY',
      items: [
        { id: 'chat', label: 'Live Chat', icon: MessageSquare },
        { id: 'forum', label: 'Discussion Forum', icon: HelpCircle },
        { id: 'polls', label: 'Poll System', icon: Vote },
        { id: 'feedback', label: 'Feedback & Grievance', icon: MessageCircleQuestion, badge: pendingFeedbackCount > 0 ? pendingFeedbackCount : undefined }
      ]
    },
    {
      title: 'RESOURCES & FINANCE',
      items: [
        { id: 'inventory', label: 'Resource Management', icon: Boxes },
        { id: 'finance', label: 'Donation & Expenses', icon: Coins }
      ]
    },
    {
      title: 'MEDIA & LEARNING',
      items: [
        { id: 'gallery', label: 'Media Gallery', icon: Image },
        { id: 'learning', label: 'Learning & Certificates', icon: GraduationCap },
        { id: 'analytics', label: 'Analytics Dashboard', icon: BarChart3 }
      ]
    }
  ];

  // Admin panel link for Admin, Super Admin, Coordinator
  const showAdmin = ['Admin', 'Super Admin', 'Coordinator'].includes(currentUser.role);

  return (
    <aside 
      id="main-sidebar"
      className={`fixed lg:static inset-y-0 left-0 z-20 w-64 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-200 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        
        {navigationGroups.map((group, groupIdx) => (
          <div key={groupIdx} className="space-y-1">
            <h3 className="px-3 text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
              {group.title}
            </h3>
            <div className="space-y-0.5 mt-1">
              {group.items.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    id={`nav-item-${item.id}`}
                    onClick={() => {
                      setActiveTab(item.id);
                      if (setMobileOpen) setMobileOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all group ${
                      isActive
                        ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200'}`} />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge !== undefined && (
                      <span className={`px-1.5 py-0.2 text-[10px] font-bold rounded-full ${
                        isActive 
                          ? 'bg-white text-sky-700' 
                          : 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* System Admin Section */}
        {showAdmin && (
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
            <h3 className="px-3 text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
              ADMINISTRATION
            </h3>
            <button
              id="nav-item-admin"
              onClick={() => {
                setActiveTab('admin');
                if (setMobileOpen) setMobileOpen(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'admin'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50'
              }`}
            >
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Admin & Audit Panel</span>
            </button>
          </div>
        )}

      </div>

      {/* Footer Role Banner */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 space-y-2">
        <div className="flex items-center justify-between p-2 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
          <div className="flex items-center gap-2.5 truncate">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <div className="text-[11px] truncate">
              <p className="font-bold text-slate-800 dark:text-slate-200 leading-none">{currentUser.role}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate mt-0.5">{currentUser.city} Chapter</p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('auth')}
            title="Newcomer Portal & Login"
            className="p-1.5 text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <UserPlus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
