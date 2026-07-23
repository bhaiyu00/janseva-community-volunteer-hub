import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { MainDashboard } from './components/dashboard/MainDashboard';
import { DailyCheckInModal } from './components/daily/DailyCheckInModal';
import { DailyTaskBoard } from './components/tasks/DailyTaskBoard';
import { EventCalendar } from './components/calendar/EventCalendar';
import { CommunityFeed } from './components/feed/CommunityFeed';
import { AnnouncementSystem } from './components/announcements/AnnouncementSystem';
import { VolunteerManagement } from './components/volunteer/VolunteerManagement';
import { DocumentCenter } from './components/documents/DocumentCenter';
import { LegalResourceLibrary } from './components/legal/LegalResourceLibrary';
import { MedicalHelpDirectory } from './components/medical/MedicalHelpDirectory';
import { ContactsDirectory } from './components/contacts/ContactsDirectory';
import { LiveChat } from './components/chat/LiveChat';
import { DiscussionForum } from './components/forum/DiscussionForum';
import { PollSystem } from './components/polls/PollSystem';
import { FeedbackSystem } from './components/feedback/FeedbackSystem';
import { ResourceManagement } from './components/inventory/ResourceManagement';
import { FinanceModule } from './components/finance/FinanceModule';
import { MediaGallery } from './components/gallery/MediaGallery';
import { LearningCenter } from './components/learning/LearningCenter';
import { PersonalProfile } from './components/profile/PersonalProfile';
import { AnalyticsDashboard } from './components/analytics/AnalyticsDashboard';
import { AdminPanel } from './components/admin/AdminPanel';
import { NewcomerAuth } from './components/auth/NewcomerAuth';
import { NotificationCenterModal } from './components/notifications/NotificationCenterModal';
import { UniversalSearchModal } from './components/search/UniversalSearchModal';

const AppContent: React.FC = () => {
  const { activeTab, isCheckInOpen, setIsCheckInOpen } = useApp();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <MainDashboard />;
      case 'tasks':
        return <DailyTaskBoard />;
      case 'calendar':
        return <EventCalendar />;
      case 'feed':
        return <CommunityFeed />;
      case 'announcements':
        return <AnnouncementSystem />;
      case 'volunteer':
        return <VolunteerManagement />;
      case 'documents':
        return <DocumentCenter />;
      case 'legal':
        return <LegalResourceLibrary />;
      case 'medical':
        return <MedicalHelpDirectory />;
      case 'contacts':
        return <ContactsDirectory />;
      case 'chat':
        return <LiveChat />;
      case 'forum':
        return <DiscussionForum />;
      case 'polls':
        return <PollSystem />;
      case 'feedback':
        return <FeedbackSystem />;
      case 'inventory':
        return <ResourceManagement />;
      case 'finance':
        return <FinanceModule />;
      case 'gallery':
        return <MediaGallery />;
      case 'learning':
        return <LearningCenter />;
      case 'profile':
        return <PersonalProfile />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'admin':
        return <AdminPanel />;
      case 'auth':
      case 'login':
        return <NewcomerAuth />;
      default:
        return <MainDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* Header Bar */}
      <Navbar 
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onOpenNotif={() => setIsNotifOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)} 
        />

        {/* Main Content Viewport */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {renderActiveView()}
          </div>
        </main>
      </div>

      {/* Global Modals */}
      {isCheckInOpen && <DailyCheckInModal onClose={() => setIsCheckInOpen(false)} />}
      <NotificationCenterModal isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
      <UniversalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
      <Analytics />
    </AppProvider>
  );
}

export default App;
