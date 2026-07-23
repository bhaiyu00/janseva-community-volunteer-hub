import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserProfile, 
  UserRole, 
  BadgeType,
  DailyAttendance, 
  TaskItem, 
  CommunityEvent, 
  FeedPost, 
  Announcement, 
  VolunteerRequest, 
  DocumentResource, 
  LegalAidContact, 
  MedicalDirectoryItem, 
  LiveChatMessage, 
  ForumTopic, 
  Poll, 
  FeedbackTicket, 
  ResourceInventory, 
  DonationRecord, 
  ExpenseRecord, 
  MediaItem, 
  NotificationItem, 
  AuditLog,
  LanguageCode
} from '../types';
import { 
  INITIAL_USERS, 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_EVENTS, 
  INITIAL_VOLUNTEER_REQUESTS, 
  INITIAL_TASKS, 
  INITIAL_POSTS, 
  INITIAL_DOCUMENTS, 
  INITIAL_LEGAL_CONTACTS, 
  INITIAL_MEDICAL_DIRECTORY, 
  INITIAL_INVENTORY, 
  INITIAL_DONATIONS, 
  INITIAL_EXPENSES, 
  INITIAL_FORUM_TOPICS, 
  INITIAL_POLLS, 
  INITIAL_FEEDBACK, 
  INITIAL_CHAT_MESSAGES, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_AUDIT_LOGS 
} from '../data/mockData';
import { TRANSLATIONS } from '../utils/translations';

interface AppContextType {
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  users: UserProfile[];
  switchUserRole: (role: UserRole) => void;
  registerUser: (userData: Omit<UserProfile, 'id' | 'qrCode' | 'joinedDate' | 'volunteerHistoryCount' | 'verified' | 'badges'> & { badges?: BadgeType[] }) => UserProfile;
  loginUser: (emailOrPhoneOrId: string) => boolean;
  logoutUser: () => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  // Search
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;

  // Modals & Panels
  isCheckInModalOpen: boolean;
  setIsCheckInModalOpen: (open: boolean) => void;
  isNotificationCenterOpen: boolean;
  setIsNotificationCenterOpen: (open: boolean) => void;

  // Features
  attendances: DailyAttendance[];
  attendanceHistory: DailyAttendance[];
  markDailyAttendance: (city: string, availability: any, statusNote: string, markedViaQR?: boolean) => void;
  
  tasks: TaskItem[];
  createTask: (task: Omit<TaskItem, 'id' | 'status'>) => void;
  acceptTask: (taskId: string) => void;
  completeTask: (taskId: string, proofNote?: string, proofUrl?: string) => void;

  events: CommunityEvent[];
  createEvent: (evt: Omit<CommunityEvent, 'id' | 'rsvps'>) => void;
  toggleRSVP: (eventId: string) => void;

  posts: FeedPost[];
  createPost: (content: string, mediaUrl?: string, mediaType?: 'image' | 'video' | 'document', documentName?: string) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, text: string) => void;

  announcements: Announcement[];
  addAnnouncement: (ann: Omit<Announcement, 'id' | 'date'>) => void;

  volunteerRequests: VolunteerRequest[];
  createVolunteerRequest: (req: Omit<VolunteerRequest, 'id' | 'helpersAssigned'>) => void;
  claimVolunteerRequest: (reqId: string) => void;

  documents: DocumentResource[];
  addDocument: (doc: Omit<DocumentResource, 'id' | 'downloadsCount' | 'uploadDate'>) => void;
  incrementDocumentDownload: (docId: string) => void;

  legalContacts: LegalAidContact[];
  medicalDirectory: MedicalDirectoryItem[];

  chatMessages: LiveChatMessage[];
  sendChatMessage: (channelId: string, text: string) => void;

  forumTopics: ForumTopic[];
  createForumTopic: (topic: Omit<ForumTopic, 'id' | 'authorName' | 'authorAvatar' | 'upvotes' | 'repliesCount' | 'createdAt'>) => void;
  upvoteForumTopic: (topicId: string) => void;

  polls: Poll[];
  createPoll: (question: string, options: string[], isAnonymous: boolean) => void;
  votePoll: (pollId: string, optionId: string) => void;

  feedbackTickets: FeedbackTicket[];
  submitFeedback: (type: any, title: string, description: string) => void;
  respondFeedback: (ticketId: string, status: any, adminResponse?: string) => void;

  inventory: ResourceInventory[];
  requestInventoryStock: (invId: string, qty: number) => void;
  updateInventoryStock: (invId: string, newQty: number) => void;

  donations: DonationRecord[];
  addDonationRecord: (don: Omit<DonationRecord, 'id' | 'date'>) => void;

  expenses: ExpenseRecord[];
  addExpenseRecord: (exp: Omit<ExpenseRecord, 'id' | 'date'>) => void;

  mediaGallery: MediaItem[];
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;

  learningModules: { id: string; title: string; description: string; category: string; duration: string; quizQuestions: string[]; isCompleted: boolean }[];
  markModuleCompleted: (id: string) => void;

  updateUserRole: (userId: string, role: UserRole) => void;
  toggleUserVerification: (userId: string) => void;

  auditLogs: AuditLog[];
  logAudit: (action: string, target: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<UserProfile[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_USERS[0]); // Super Admin default
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [isNotificationCenterOpen, setIsNotificationCenterOpen] = useState(false);

  // Data States
  const [attendances, setAttendances] = useState<DailyAttendance[]>([
    {
      id: 'att-1',
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      date: new Date().toISOString().split('T')[0],
      time: '09:15 AM',
      city: currentUser.city,
      availability: 'Available',
      statusNote: 'On-site coordinating flood relief tasks.'
    }
  ]);

  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [events, setEvents] = useState<CommunityEvent[]>(INITIAL_EVENTS);
  const [posts, setPosts] = useState<FeedPost[]>(INITIAL_POSTS);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [volunteerRequests, setVolunteerRequests] = useState<VolunteerRequest[]>(INITIAL_VOLUNTEER_REQUESTS);
  const [documents, setDocuments] = useState<DocumentResource[]>(INITIAL_DOCUMENTS);
  const [legalContacts] = useState<LegalAidContact[]>(INITIAL_LEGAL_CONTACTS);
  const [medicalDirectory] = useState<MedicalDirectoryItem[]>(INITIAL_MEDICAL_DIRECTORY);
  const [chatMessages, setChatMessages] = useState<LiveChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [forumTopics, setForumTopics] = useState<ForumTopic[]>(INITIAL_FORUM_TOPICS);
  const [polls, setPolls] = useState<Poll[]>(INITIAL_POLLS);
  const [feedbackTickets, setFeedbackTickets] = useState<FeedbackTicket[]>(INITIAL_FEEDBACK);
  const [inventory, setInventory] = useState<ResourceInventory[]>(INITIAL_INVENTORY);
  const [donations, setDonations] = useState<DonationRecord[]>(INITIAL_DONATIONS);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(INITIAL_EXPENSES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  const [learningModules, setLearningModules] = useState([
    {
      id: 'lm1',
      title: 'Volunteer Orientation & Ethics',
      description: 'Introduction to JanSeva principles, code of conduct, and field communication protocols.',
      category: 'Orientation',
      duration: '15 mins',
      quizQuestions: ['JanSeva Mission Overview', 'Code of Conduct & Safety', 'Field Incident Reporting'],
      isCompleted: true
    },
    {
      id: 'lm2',
      title: 'Flood & Disaster Relief Protocol',
      description: 'Standard operating procedures for flood warning distribution, rescue coordination, and medical triage.',
      category: 'Disaster Response',
      duration: '30 mins',
      quizQuestions: ['Flood Safety Guidelines', 'Resource Distribution Desk', 'Communication Frequencies'],
      isCompleted: false
    },
    {
      id: 'lm3',
      title: 'Community Legal Rights & RTI Assistance',
      description: 'Basic guide to public information filing, legal aid referrals, and documentation verification.',
      category: 'Legal Aid',
      duration: '25 mins',
      quizQuestions: ['RTI Application Process', 'Free Legal Desk Eligibility', 'Consumer Grievance Protocol'],
      isCompleted: false
    }
  ]);

  const [mediaGallery] = useState<MediaItem[]>([
    {
      id: 'm1',
      title: 'Tree Plantation Dadar Park',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
      album: 'Environmental Drives',
      tags: ['Mumbai', 'Trees', 'Volunteers'],
      uploadedBy: 'Aarav Sharma',
      date: '2026-07-21'
    },
    {
      id: 'm2',
      title: 'Free Health Camp Setup',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
      album: 'Health Camps',
      tags: ['Medical', 'Pune', 'Checkup'],
      uploadedBy: 'Dr. Ramesh Kulkarni',
      date: '2026-07-20'
    }
  ]);

  // Handle dark mode DOM class
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const t = (key: string) => {
    return TRANSLATIONS[language]?.[key] || TRANSLATIONS.en[key] || key;
  };

  const switchUserRole = (role: UserRole) => {
    const found = users.find(u => u.role === role);
    if (found) {
      setCurrentUser(found);
      logAudit(`Switched role to ${role}`, currentUser.name);
    } else {
      // Create custom temporary user for this role
      const newUser: UserProfile = {
        id: `u-${Date.now()}`,
        name: `Demo ${role}`,
        email: `${role.toLowerCase().replace(/\s+/g, '')}@janseva.org`,
        avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200`,
        role: role,
        city: 'Mumbai',
        skills: ['Community Organizing'],
        languages: ['English', 'Hindi'],
        interests: ['Community Service'],
        badges: ['Volunteer'],
        volunteerHistoryCount: 5,
        qrCode: `JANSEVA-QR-${role.toUpperCase()}-NEW`,
        phone: '+91 99000 00000',
        verified: true,
        joinedDate: new Date().toISOString().split('T')[0]
      };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      logAudit(`Switched role to ${role}`, newUser.name);
    }
  };

  const logAudit = (action: string, target: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      actor: `${currentUser.name} (${currentUser.role})`,
      action,
      target,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      ipAddress: '192.168.1.100'
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Actions
  const markDailyAttendance = (city: string, availability: any, statusNote: string, markedViaQR?: boolean) => {
    const newAtt: DailyAttendance = {
      id: `att-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      city,
      availability,
      statusNote,
      markedViaQR
    };
    setAttendances(prev => [newAtt, ...prev]);
    logAudit('Marked Daily Attendance', `${city} - ${availability}`);
  };

  const createTask = (task: Omit<TaskItem, 'id' | 'status'>) => {
    const newTask: TaskItem = {
      ...task,
      id: `tsk-${Date.now()}`,
      status: 'Open'
    };
    setTasks(prev => [newTask, ...prev]);
    logAudit('Created Task', task.title);
  };

  const acceptTask = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          status: 'In Progress',
          assignedToId: currentUser.id,
          assignedToName: currentUser.name
        };
      }
      return t;
    }));
    logAudit('Accepted Task', taskId);
  };

  const completeTask = (taskId: string, proofNote?: string, proofUrl?: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          status: 'Completed',
          proofNote,
          proofUrl: proofUrl || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=400'
        };
      }
      return t;
    }));
    logAudit('Completed Task', taskId);
  };

  const createEvent = (evt: Omit<CommunityEvent, 'id' | 'rsvps'>) => {
    const newEvt: CommunityEvent = {
      ...evt,
      id: `evt-${Date.now()}`,
      rsvps: [currentUser.id]
    };
    setEvents(prev => [newEvt, ...prev]);
    logAudit('Created Community Event', evt.title);
  };

  const toggleRSVP = (eventId: string) => {
    setEvents(prev => prev.map(e => {
      if (e.id === eventId) {
        const hasRsvped = e.rsvps.includes(currentUser.id);
        const updated = hasRsvped
          ? e.rsvps.filter(id => id !== currentUser.id)
          : [...e.rsvps, currentUser.id];
        return { ...e, rsvps: updated };
      }
      return e;
    }));
  };

  const createPost = (content: string, mediaUrl?: string, mediaType?: 'image' | 'video' | 'document', documentName?: string) => {
    const newPost: FeedPost = {
      id: `post-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      authorRole: currentUser.role,
      timestamp: 'Just now',
      content,
      mediaUrl,
      mediaType,
      documentName,
      likes: [],
      reactions: { '❤️': 0, '👏': 0, '👍': 0 },
      comments: [],
      shares: 0,
      tags: ['JanSeva']
    };
    setPosts(prev => [newPost, ...prev]);
    logAudit('Created Feed Post', content.substring(0, 30));
  };

  const likePost = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const hasLiked = p.likes.includes(currentUser.id);
        const updatedLikes = hasLiked
          ? p.likes.filter(id => id !== currentUser.id)
          : [...p.likes, currentUser.id];
        return { ...p, likes: updatedLikes };
      }
      return p;
    }));
  };

  const addComment = (postId: string, text: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const newCmt = {
          id: `c-${Date.now()}`,
          authorId: currentUser.id,
          authorName: currentUser.name,
          authorAvatar: currentUser.avatar,
          timestamp: 'Just now',
          text
        };
        return { ...p, comments: [...p.comments, newCmt] };
      }
      return p;
    }));
  };

  const addAnnouncement = (ann: Omit<Announcement, 'id' | 'date'>) => {
    const newAnn: Announcement = {
      ...ann,
      id: `ann-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setAnnouncements(prev => [newAnn, ...prev]);

    // Send real-time notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: ann.isUrgent ? 'URGENT Announcement' : 'New Announcement',
        message: ann.title,
        timestamp: 'Just now',
        type: 'announcement',
        read: false,
        linkTab: 'announcements'
      },
      ...prev
    ]);
    logAudit('Posted Announcement', ann.title);
  };

  const createVolunteerRequest = (req: Omit<VolunteerRequest, 'id' | 'helpersAssigned'>) => {
    const newReq: VolunteerRequest = {
      ...req,
      id: `vol-req-${Date.now()}`,
      helpersAssigned: []
    };
    setVolunteerRequests(prev => [newReq, ...prev]);
    logAudit('Created Volunteer Request', req.title);
  };

  const claimVolunteerRequest = (reqId: string) => {
    setVolunteerRequests(prev => prev.map(r => {
      if (r.id === reqId) {
        if (!r.helpersAssigned.includes(currentUser.id)) {
          return { ...r, helpersAssigned: [...r.helpersAssigned, currentUser.id] };
        }
      }
      return r;
    }));
    logAudit("Clicked 'I'll Help' on Volunteer Request", reqId);
  };

  const addDocument = (doc: Omit<DocumentResource, 'id' | 'downloadsCount' | 'uploadDate'>) => {
    const newDoc: DocumentResource = {
      ...doc,
      id: `doc-${Date.now()}`,
      downloadsCount: 0,
      uploadDate: new Date().toISOString().split('T')[0]
    };
    setDocuments(prev => [newDoc, ...prev]);
    logAudit('Uploaded Document', doc.title);
  };

  const incrementDocumentDownload = (docId: string) => {
    setDocuments(prev => prev.map(d => d.id === docId ? { ...d, downloadsCount: d.downloadsCount + 1 } : d));
  };

  const sendChatMessage = (channelId: string, text: string) => {
    const newMsg: LiveChatMessage = {
      id: `msg-${Date.now()}`,
      channelId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      senderRole: currentUser.role,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages(prev => [...prev, newMsg]);

    // Simulate community response after 2.5 seconds if channel is general or volunteer
    setTimeout(() => {
      const botResponse: LiveChatMessage = {
        id: `msg-reply-${Date.now()}`,
        channelId,
        senderId: 'u2',
        senderName: 'Adv. Priya Deshmukh',
        senderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
        senderRole: 'Lawyer',
        text: `Thanks ${currentUser.name}! I received your message regarding this task. Let's sync up.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prevMsgs => [...prevMsgs, botResponse]);
    }, 2500);
  };

  const createForumTopic = (topic: Omit<ForumTopic, 'id' | 'authorName' | 'authorAvatar' | 'upvotes' | 'repliesCount' | 'createdAt'>) => {
    const newTopic: ForumTopic = {
      ...topic,
      id: `forum-${Date.now()}`,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      upvotes: [currentUser.id],
      repliesCount: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setForumTopics(prev => [newTopic, ...prev]);
    logAudit('Created Forum Topic', topic.title);
  };

  const upvoteForumTopic = (topicId: string) => {
    setForumTopics(prev => prev.map(t => {
      if (t.id === topicId) {
        const hasUpvoted = t.upvotes.includes(currentUser.id);
        const updated = hasUpvoted
          ? t.upvotes.filter(id => id !== currentUser.id)
          : [...t.upvotes, currentUser.id];
        return { ...t, upvotes: updated };
      }
      return t;
    }));
  };

  const createPoll = (question: string, options: string[], isAnonymous: boolean) => {
    const newPoll: Poll = {
      id: `poll-${Date.now()}`,
      question,
      options: options.map((opt, idx) => ({ id: `opt-${idx}`, text: opt, votes: [] })),
      createdBy: currentUser.name,
      isAnonymous,
      isClosed: false,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setPolls(prev => [newPoll, ...prev]);
    logAudit('Created Community Poll', question);
  };

  const votePoll = (pollId: string, optionId: string) => {
    setPolls(prev => prev.map(p => {
      if (p.id === pollId) {
        const updatedOptions = p.options.map(opt => {
          const userVotedInThisOption = opt.votes.includes(currentUser.id);
          if (opt.id === optionId) {
            return {
              ...opt,
              votes: userVotedInThisOption ? opt.votes : [...opt.votes, currentUser.id]
            };
          } else {
            return {
              ...opt,
              votes: opt.votes.filter(id => id !== currentUser.id)
            };
          }
        });
        return { ...p, options: updatedOptions };
      }
      return p;
    }));
  };

  const submitFeedback = (type: any, title: string, description: string) => {
    const newFb: FeedbackTicket = {
      id: `fb-${Date.now()}`,
      type,
      title,
      description,
      submittedBy: currentUser.name,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    };
    setFeedbackTickets(prev => [newFb, ...prev]);
    logAudit('Submitted Feedback/Grievance', title);
  };

  const respondFeedback = (ticketId: string, status: any, adminResponse?: string) => {
    setFeedbackTickets(prev => prev.map(t => t.id === ticketId ? { ...t, status, adminResponse } : t));
    logAudit('Updated Feedback Ticket Status', ticketId);
  };

  const requestInventoryStock = (invId: string, qty: number) => {
    setInventory(prev => prev.map(i => i.id === invId ? { ...i, requestedQty: i.requestedQty + qty } : i));
    logAudit('Requested Inventory Stock', `${invId} - Qty: ${qty}`);
  };

  const updateInventoryStock = (invId: string, newQty: number) => {
    setInventory(prev => prev.map(i => i.id === invId ? { ...i, availableQty: newQty, lastUpdated: new Date().toISOString().split('T')[0] } : i));
    logAudit('Updated Inventory Available Quantity', `${invId} - New Qty: ${newQty}`);
  };

  const addDonationRecord = (don: Omit<DonationRecord, 'id' | 'date'>) => {
    const newDon: DonationRecord = {
      ...don,
      id: `don-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setDonations(prev => [newDon, ...prev]);
    logAudit('Manually Recorded Donation', don.donorName);
  };

  const addExpenseRecord = (exp: Omit<ExpenseRecord, 'id' | 'date'>) => {
    const newExp: ExpenseRecord = {
      ...exp,
      id: `exp-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setExpenses(prev => [newExp, ...prev]);
    logAudit('Recorded Expense Entry', exp.title);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const markModuleCompleted = (id: string) => {
    setLearningModules(prev => prev.map(m => m.id === id ? { ...m, isCompleted: true } : m));
    logAudit('Completed Training Module', id);
  };

  const updateUserRole = (userId: string, role: UserRole) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role } : u));
    logAudit('Updated User Role', `${userId} -> ${role}`);
  };

  const toggleUserVerification = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, verified: !u.verified } : u));
    logAudit('Toggled User Verification', userId);
  };

  const registerUser = (userData: Omit<UserProfile, 'id' | 'qrCode' | 'joinedDate' | 'volunteerHistoryCount' | 'verified' | 'badges'> & { badges?: BadgeType[] }): UserProfile => {
    const newId = `u-new-${Date.now().toString().slice(-4)}`;
    const newUser: UserProfile = {
      ...userData,
      id: newId,
      badges: userData.badges || ['Volunteer'],
      volunteerHistoryCount: 0,
      qrCode: `JANSEVA-QR-${userData.role.toUpperCase()}-${newId}`,
      verified: true,
      joinedDate: new Date().toISOString().split('T')[0]
    };
    setUsers(prev => [newUser, ...prev]);
    setCurrentUser(newUser);
    logAudit('Registered New Citizen Account', `${newUser.name} (${newUser.role})`);
    
    // Add welcome notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: `Welcome to JanSeva, ${newUser.name}!`,
        message: 'Your account has been created. Complete your daily attendance and join active community drives.',
        date: 'Just now',
        read: false,
        type: 'announcement'
      },
      ...prev
    ]);

    return newUser;
  };

  const loginUser = (emailOrPhoneOrId: string): boolean => {
    const q = emailOrPhoneOrId.toLowerCase().trim();
    const found = users.find(u => 
      u.email.toLowerCase() === q || 
      u.phone.toLowerCase() === q || 
      u.id.toLowerCase() === q ||
      u.name.toLowerCase().includes(q)
    );

    if (found) {
      setCurrentUser(found);
      logAudit('Citizen Login', found.name);
      return true;
    }
    return false;
  };

  const logoutUser = () => {
    logAudit('Citizen Logout', currentUser.name);
    setActiveTab('auth');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users,
        switchUserRole,
        registerUser,
        loginUser,
        logoutUser,
        language,
        setLanguage,
        t,
        theme,
        toggleTheme,
        activeTab,
        setActiveTab,
        searchQuery,
        setSearchQuery,
        isSearchModalOpen,
        setIsSearchModalOpen,
        isCheckInModalOpen,
        setIsCheckInModalOpen,
        isNotificationCenterOpen,
        setIsNotificationCenterOpen,
        attendances,
        attendanceHistory: attendances,
        markDailyAttendance,
        tasks,
        createTask,
        acceptTask,
        completeTask,
        events,
        createEvent,
        toggleRSVP,
        posts,
        createPost,
        likePost,
        addComment,
        announcements,
        addAnnouncement,
        volunteerRequests,
        createVolunteerRequest,
        claimVolunteerRequest,
        documents,
        addDocument,
        incrementDocumentDownload,
        legalContacts,
        medicalDirectory,
        chatMessages,
        sendChatMessage,
        forumTopics,
        createForumTopic,
        upvoteForumTopic,
        polls,
        createPoll,
        votePoll,
        feedbackTickets,
        submitFeedback,
        respondFeedback,
        inventory,
        requestInventoryStock,
        updateInventoryStock,
        donations,
        addDonationRecord,
        expenses,
        addExpenseRecord,
        mediaGallery,
        notifications,
        markNotificationRead,
        clearAllNotifications,
        learningModules,
        markModuleCompleted,
        updateUserRole,
        toggleUserVerification,
        auditLogs,
        logAudit
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
