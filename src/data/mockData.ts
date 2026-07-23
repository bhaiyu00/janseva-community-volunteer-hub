import { 
  UserProfile, 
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
  AuditLog 
} from '../types';

export const INITIAL_USERS: UserProfile[] = [
  {
    id: 'u1',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@janseva.org',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    role: 'Super Admin',
    city: 'Mumbai',
    skills: ['Operations', 'Crisis Management', 'Public Speaking', 'Community Organizing'],
    languages: ['English', 'Hindi', 'Marathi'],
    interests: ['Disaster Relief', 'Legal Awareness', 'Youth Leadership'],
    badges: ['Top Contributor', 'Organizer', 'Speaker'],
    volunteerHistoryCount: 42,
    qrCode: 'JANSEVA-QR-SUPERADMIN-001',
    phone: '+91 98200 11223',
    verified: true,
    joinedDate: '2024-01-15'
  },
  {
    id: 'u2',
    name: 'Priya Deshmukh',
    email: 'priya.legal@janseva.org',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    role: 'Lawyer',
    city: 'Pune',
    skills: ['Constitutional Rights', 'Public Interest Litigation', 'Legal Aid', 'Drafting'],
    languages: ['English', 'Marathi', 'Hindi'],
    interests: ['Human Rights', 'Labor Law', 'Women Safety'],
    badges: ['Volunteer', 'Speaker', 'Helper'],
    volunteerHistoryCount: 28,
    qrCode: 'JANSEVA-QR-LAWYER-002',
    phone: '+91 98233 44556',
    verified: true,
    joinedDate: '2024-02-10'
  },
  {
    id: 'u3',
    name: 'Dr. Ramesh Kulkarni',
    email: 'dr.ramesh@healthhub.org',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200',
    role: 'Medical Volunteer',
    city: 'Mumbai',
    skills: ['First Aid', 'Emergency Medicine', 'Triage', 'Health Camps'],
    languages: ['English', 'Hindi', 'Gujarati'],
    interests: ['Free Clinics', 'Rural Sanitation', 'Child Care'],
    badges: ['Helper', 'Top Contributor'],
    volunteerHistoryCount: 35,
    qrCode: 'JANSEVA-QR-MED-003',
    phone: '+91 98111 88990',
    verified: true,
    joinedDate: '2024-01-20'
  },
  {
    id: 'u4',
    name: 'Ananya Verma',
    email: 'ananya.v@designhub.io',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    role: 'Volunteer',
    city: 'Delhi',
    skills: ['Poster Design', 'Social Media', 'Photography', 'Canva'],
    languages: ['English', 'Hindi'],
    interests: ['Graphic Arts', 'Digital Awareness'],
    badges: ['Designer', 'Volunteer'],
    volunteerHistoryCount: 15,
    qrCode: 'JANSEVA-QR-VOL-004',
    phone: '+91 98765 43210',
    verified: true,
    joinedDate: '2024-03-01'
  },
  {
    id: 'u5',
    name: 'Vikram Singh',
    email: 'vikram.coord@janseva.org',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    role: 'Coordinator',
    city: 'Nagpur',
    skills: ['Logistics', 'Food Distribution', 'Event Planning', 'Driver'],
    languages: ['Hindi', 'Marathi'],
    interests: ['Food Drives', 'Elderly Support'],
    badges: ['Organizer', 'Helper'],
    volunteerHistoryCount: 22,
    qrCode: 'JANSEVA-QR-COORD-005',
    phone: '+91 98900 66778',
    verified: true,
    joinedDate: '2024-02-18'
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Urgent: Monsoon Relief Food Drive in Lower Parel',
    content: 'We are organizing an emergency food and clean water ration pack distribution drive this Saturday at 9:00 AM. Volunteers with vehicles and packaging experience are urgently required.',
    category: 'Volunteer Requirement',
    postedBy: 'Aarav Sharma (Super Admin)',
    date: '2026-07-22',
    isUrgent: true
  },
  {
    id: 'ann-2',
    title: 'New Legal Aid Handbook 2026 Published',
    content: 'The Legal Desk has released the updated "Know Your Rights & Legal Protection Guide 2026" available in PDF format under the Document Center.',
    category: 'Document Update',
    postedBy: 'Priya Deshmukh (Lawyer)',
    date: '2026-07-21',
    isUrgent: false
  },
  {
    id: 'ann-3',
    title: 'Monthly Volunteer Coordination Meeting',
    content: 'All city leads and committee coordinators are requested to attend the virtual planning session on Sunday at 5:00 PM via Google Meet.',
    category: 'Meeting Reminder',
    postedBy: 'Vikram Singh (Coordinator)',
    date: '2026-07-20',
    isUrgent: false
  }
];

export const INITIAL_EVENTS: CommunityEvent[] = [
  {
    id: 'evt-1',
    title: 'Free Mega Health & Eye Checkup Camp',
    description: 'Complimentary general health checkups, blood pressure screening, eye consultations, and free prescription glasses distribution for senior citizens.',
    category: 'Volunteer Session',
    date: '2026-07-26',
    time: '09:00 AM - 02:00 PM',
    location: 'Community Center, Dadar West',
    city: 'Mumbai',
    organizer: 'Dr. Ramesh Kulkarni',
    rsvps: ['u1', 'u3', 'u4', 'u5'],
    maxParticipants: 100
  },
  {
    id: 'evt-2',
    title: 'Legal Literacy & Domestic Rights Workshop',
    description: 'An interactive seminar explaining fundamental legal rights, free legal representation options, and police assistance guidelines.',
    category: 'Awareness Program',
    date: '2026-07-29',
    time: '11:00 AM - 01:00 PM',
    location: 'Town Hall Library, Sadashiv Peth',
    city: 'Pune',
    organizer: 'Priya Deshmukh',
    rsvps: ['u2', 'u1'],
    maxParticipants: 50
  },
  {
    id: 'evt-3',
    title: 'Youth Volunteer Training & Orientation',
    description: 'Onboarding new volunteers on event coordination, emergency response protocols, and digital campaign management.',
    category: 'Gathering',
    date: '2026-08-02',
    time: '04:00 PM - 06:30 PM',
    location: 'JanSeva Hub, Connaught Place',
    city: 'Delhi',
    organizer: 'Ananya Verma',
    rsvps: ['u4', 'u5'],
    maxParticipants: 40
  }
];

export const INITIAL_VOLUNTEER_REQUESTS: VolunteerRequest[] = [
  {
    id: 'vol-req-1',
    roleNeeded: 'Doctor',
    title: 'Volunteers Needed for Weekend Health Camp',
    description: 'Looking for 2 general physicians and 1 ophthalmologist for Senior Citizen Screening.',
    location: 'Dadar Community Center, Mumbai',
    date: '2026-07-26',
    helpersAssigned: ['u3'],
    requiredCount: 3,
    contactPerson: 'Dr. Ramesh Kulkarni',
    phone: '+91 98111 88990'
  },
  {
    id: 'vol-req-2',
    roleNeeded: 'Designer',
    title: 'Social Media Banner Design for Women Safety Campaign',
    description: 'Need creative posters and Instagram carousels in Hindi and English.',
    location: 'Remote / Online',
    date: '2026-07-25',
    helpersAssigned: ['u4'],
    requiredCount: 2,
    contactPerson: 'Ananya Verma',
    phone: '+91 98765 43210'
  },
  {
    id: 'vol-req-3',
    roleNeeded: 'Driver',
    title: 'Van Driver for Medical Supply Delivery',
    description: 'Need a licensed driver with commercial or light motor vehicle experience for 1 day relief transport.',
    location: 'Nagpur Warehouse to Wardha',
    date: '2026-07-27',
    helpersAssigned: ['u5'],
    requiredCount: 2,
    contactPerson: 'Vikram Singh',
    phone: '+91 98900 66778'
  }
];

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: 'tsk-1',
    title: 'Design Awareness Poster for Tree Plantation Drive',
    description: 'Create an A3 high-resolution printable banner focusing on urban greening.',
    category: 'Poster Design',
    assignedToId: 'u4',
    assignedToName: 'Ananya Verma',
    status: 'In Progress',
    createdBy: 'Aarav Sharma',
    dueDate: '2026-07-24',
    priority: 'High'
  },
  {
    id: 'tsk-2',
    title: 'Publish Legal Awareness Carousels on Instagram',
    description: 'Format the 5 key constitutional rights points into 1080x1080 slides.',
    category: 'Social Media',
    assignedToId: 'u4',
    assignedToName: 'Ananya Verma',
    status: 'Completed',
    createdBy: 'Priya Deshmukh',
    dueDate: '2026-07-20',
    proofNote: 'Published on Instagram handle @JanSevaOfficial with 1.2k views.',
    priority: 'Medium'
  },
  {
    id: 'tsk-3',
    title: 'Document Ration Pack Distribution Receipts',
    description: 'Scan and enter vendor bills into the Expense Ledger.',
    category: 'Documentation',
    assignedToId: 'u5',
    assignedToName: 'Vikram Singh',
    status: 'In Progress',
    createdBy: 'Aarav Sharma',
    dueDate: '2026-07-25',
    priority: 'High'
  },
  {
    id: 'tsk-4',
    title: 'Set up Registration Desk at Health Camp',
    description: 'Arrange tables, QR scanner banners, and patient queue tokens.',
    category: 'Medical Support',
    assignedToId: undefined,
    assignedToName: undefined,
    status: 'Open',
    createdBy: 'Dr. Ramesh Kulkarni',
    dueDate: '2026-07-26',
    priority: 'Urgent'
  }
];

export const INITIAL_POSTS: FeedPost[] = [
  {
    id: 'post-1',
    authorId: 'u1',
    authorName: 'Aarav Sharma',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    authorRole: 'Super Admin',
    timestamp: '2 hours ago',
    content: 'Huge shoutout to all 35 volunteers who showed up for yesterday\'s city clean-up and tree sapling distribution! Together we planted over 150 native trees in Dadar Park. Check out the photos below! 🌳✨',
    mediaUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    mediaType: 'image',
    likes: ['u2', 'u3', 'u4', 'u5'],
    reactions: { '❤️': 12, '👏': 18, '🙌': 8 },
    comments: [
      {
        id: 'c1',
        authorId: 'u4',
        authorName: 'Ananya Verma',
        authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
        timestamp: '1 hour ago',
        text: 'So proud to be part of this drive! The enthusiasm was contagious.'
      }
    ],
    shares: 5,
    tags: ['TreePlantation', 'CleanCity', 'MumbaiVolunteers']
  },
  {
    id: 'post-2',
    authorId: 'u2',
    authorName: 'Priya Deshmukh',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    authorRole: 'Lawyer',
    timestamp: '5 hours ago',
    content: 'Know Your Rights Series #4: What should you do if an employer withholds wages? We have compiled a step-by-step notice template and free legal aid helpline details in the attached document.',
    mediaType: 'document',
    documentName: 'Wage_Protection_Rights_Guide_2026.pdf',
    likes: ['u1', 'u3', 'u5'],
    reactions: { '👍': 15, '💡': 9 },
    comments: [],
    shares: 12,
    tags: ['LegalRights', 'LaborAid', 'JanSevaJustice']
  }
];

export const INITIAL_DOCUMENTS: DocumentResource[] = [
  {
    id: 'doc-1',
    title: 'JanSeva Legal Aid Handbook 2026',
    category: 'PDFs',
    fileUrl: '#',
    fileSize: '3.4 MB',
    fileType: 'PDF',
    uploadedBy: 'Priya Deshmukh',
    uploadDate: '2026-07-21',
    downloadsCount: 142,
    tags: ['Legal', 'Rights', 'Handbook']
  },
  {
    id: 'doc-2',
    title: 'Emergency First Aid Standard Operating Procedures',
    category: 'Training Material',
    fileUrl: '#',
    fileSize: '1.8 MB',
    fileType: 'PDF',
    uploadedBy: 'Dr. Ramesh Kulkarni',
    uploadDate: '2026-07-15',
    downloadsCount: 89,
    tags: ['Medical', 'FirstAid', 'Safety']
  },
  {
    id: 'doc-3',
    title: 'Volunteer Event Planning Banner Templates',
    category: 'Posters',
    fileUrl: '#',
    fileSize: '12.5 MB',
    fileType: 'ZIP',
    uploadedBy: 'Ananya Verma',
    uploadDate: '2026-07-18',
    downloadsCount: 56,
    tags: ['Design', 'Poster', 'Templates']
  }
];

export const INITIAL_LEGAL_CONTACTS: LegalAidContact[] = [
  {
    id: 'leg-1',
    name: 'Adv. Priya Deshmukh',
    specialty: 'Civil Rights & Labor Protection',
    city: 'Pune',
    phone: '+91 98233 44556',
    email: 'priya.legal@janseva.org',
    availability: 'Mon-Fri, 4 PM - 7 PM',
    isVolunteer: true
  },
  {
    id: 'leg-2',
    name: 'Adv. Rajesh Mehta',
    specialty: 'Family Law & Consumer Grievances',
    city: 'Mumbai',
    phone: '+91 98201 99887',
    email: 'rmehta.adv@gmail.com',
    availability: 'Tue & Thu, 5 PM - 8 PM',
    isVolunteer: true
  },
  {
    id: 'leg-3',
    name: 'District Free Legal Services Authority (DLSA)',
    specialty: 'Government Free Legal Aid Cell',
    city: 'Statewide',
    phone: '15100 (Toll Free)',
    email: 'helpdesk@dlsa.gov.in',
    availability: '24x7 Helpline',
    isVolunteer: false
  }
];

export const INITIAL_MEDICAL_DIRECTORY: MedicalDirectoryItem[] = [
  {
    id: 'med-1',
    name: 'Dr. Ramesh Kulkarni',
    type: 'Doctor',
    specialty: 'General Physician & Disaster Triage',
    address: 'Kulkarni Clinic, Shivaji Park',
    city: 'Mumbai',
    phone: '+91 98111 88990',
    emergency24x7: true
  },
  {
    id: 'med-2',
    name: 'City Care Hospital',
    type: 'Hospital',
    specialty: 'Emergency Care, ICU, Ambulance Service',
    address: 'Plot 42, Marine Drive Link Road',
    city: 'Mumbai',
    phone: '+91 22 2450 9000',
    emergency24x7: true
  },
  {
    id: 'med-3',
    name: 'Red Cross First Aid Center',
    type: 'First Aid Center',
    specialty: 'Wound Dressing, Blood Donations, Dehydration Care',
    address: 'Near Old Bus Stand, Camp',
    city: 'Pune',
    phone: '+91 20 2613 1122',
    emergency24x7: false
  }
];

export const INITIAL_INVENTORY: ResourceInventory[] = [
  {
    id: 'inv-1',
    itemName: 'Water Containers',
    category: 'Relief',
    availableQty: 120,
    requestedQty: 30,
    unit: '20L Canisters',
    location: 'Mumbai Central Warehouse',
    lastUpdated: '2026-07-22'
  },
  {
    id: 'inv-2',
    itemName: 'Food Packs',
    category: 'Rations',
    availableQty: 450,
    requestedQty: 100,
    unit: 'Dry Ration Boxes',
    location: 'Dadar Storage',
    lastUpdated: '2026-07-22'
  },
  {
    id: 'inv-3',
    itemName: 'Medicines',
    category: 'Healthcare',
    availableQty: 85,
    requestedQty: 20,
    unit: 'First Aid Kits',
    location: 'Health Camp Van',
    lastUpdated: '2026-07-21'
  },
  {
    id: 'inv-4',
    itemName: 'Banners & Posters',
    category: 'Logistics',
    availableQty: 25,
    requestedQty: 5,
    unit: 'Vinyl Stands',
    location: 'Pune Office',
    lastUpdated: '2026-07-19'
  },
  {
    id: 'inv-5',
    itemName: 'Speakers & Mic',
    category: 'Equipment',
    availableQty: 4,
    requestedQty: 2,
    unit: 'Portable Sets',
    location: 'Mumbai Office',
    lastUpdated: '2026-07-20'
  },
  {
    id: 'inv-6',
    itemName: 'Vehicles',
    category: 'Transport',
    availableQty: 2,
    requestedQty: 1,
    unit: 'Minivans',
    location: 'Nagpur Hub',
    lastUpdated: '2026-07-18'
  }
];

export const INITIAL_DONATIONS: DonationRecord[] = [
  {
    id: 'don-1',
    donorName: 'Rotary Club Mumbai West',
    type: 'In-Kind',
    amountOrItem: '200 Dry Food Packets',
    purpose: 'Monsoon Relief Drive',
    date: '2026-07-20',
    status: 'Received',
    recordedBy: 'Vikram Singh'
  },
  {
    id: 'don-2',
    donorName: 'Sunita & Friends Community Trust',
    type: 'Cash',
    amountOrItem: '₹ 50,000',
    purpose: 'Free Medical Camp Supplies',
    date: '2026-07-18',
    status: 'Received',
    recordedBy: 'Aarav Sharma'
  }
];

export const INITIAL_EXPENSES: ExpenseRecord[] = [
  {
    id: 'exp-1',
    title: 'Banner Printing for Legal Aid Workshop',
    category: 'Printing & Banners',
    amount: 3500,
    date: '2026-07-19',
    approvedBy: 'Aarav Sharma'
  },
  {
    id: 'exp-2',
    title: 'Refreshments & Water for Tree Plantation Volunteers',
    category: 'Food & Water',
    amount: 4200,
    date: '2026-07-21',
    approvedBy: 'Vikram Singh'
  }
];

export const INITIAL_FORUM_TOPICS: ForumTopic[] = [
  {
    id: 'forum-1',
    title: 'How can we improve emergency flood response speed in low-lying areas?',
    content: 'During heavy rainfall, communication drops rapidly. Should we set up localized WhatsApp emergency trees or SMS broadcasts?',
    authorName: 'Vikram Singh',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    category: 'Ideas',
    isPinned: true,
    upvotes: ['u1', 'u2', 'u3', 'u4'],
    repliesCount: 8,
    createdAt: '2026-07-20'
  },
  {
    id: 'forum-2',
    title: 'Question regarding volunteer certificate verification process',
    content: 'Are online volunteering hours eligible for official NGO experience certificates?',
    authorName: 'Ananya Verma',
    authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    category: 'Questions',
    isPinned: false,
    upvotes: ['u1', 'u5'],
    repliesCount: 3,
    createdAt: '2026-07-21'
  }
];

export const INITIAL_POLLS: Poll[] = [
  {
    id: 'poll-1',
    question: 'Which skill workshop should JanSeva organize next month?',
    options: [
      { id: 'opt-1', text: 'Disaster Relief & First Aid', votes: ['u1', 'u3', 'u5'] },
      { id: 'opt-2', text: 'Public Speaking & Community Leadership', votes: ['u4'] },
      { id: 'opt-3', text: 'Digital Campaigning & Poster Design', votes: ['u2'] },
      { id: 'opt-4', text: 'Legal Rights & Consumer Laws', votes: [] }
    ],
    createdBy: 'Aarav Sharma',
    isAnonymous: false,
    isClosed: false,
    createdAt: '2026-07-19'
  }
];

export const INITIAL_FEEDBACK: FeedbackTicket[] = [
  {
    id: 'fb-1',
    type: 'Suggestion',
    title: 'Add Hindi audio instructions in Legal Aid handbook',
    description: 'Many elderly members prefer audio explanations over reading PDFs.',
    submittedBy: 'Ananya Verma',
    status: 'Under Review',
    date: '2026-07-21',
    adminResponse: 'Great suggestion! We are recording short MP3 clips with Lawyer Priya.'
  }
];

export const INITIAL_CHAT_MESSAGES: LiveChatMessage[] = [
  {
    id: 'msg-1',
    channelId: 'general',
    senderId: 'u1',
    senderName: 'Aarav Sharma',
    senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    senderRole: 'Super Admin',
    text: 'Welcome everyone to the JanSeva Live Community Channel! Please keep discussion respectful and goal-oriented.',
    timestamp: '10:00 AM'
  },
  {
    id: 'msg-2',
    channelId: 'general',
    senderId: 'u3',
    senderName: 'Dr. Ramesh Kulkarni',
    senderAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200',
    senderRole: 'Medical Volunteer',
    text: 'Good morning! All medical supplies for the Dadar camp are packed and ready.',
    timestamp: '10:15 AM'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Urgent Volunteer Needed',
    message: 'Doctor requested for Dadar Health Camp on July 26.',
    timestamp: '10 mins ago',
    type: 'volunteer',
    read: false,
    linkTab: 'volunteer'
  },
  {
    id: 'notif-2',
    title: 'New Announcement Posted',
    message: 'Monsoon Relief Food Drive details updated.',
    timestamp: '1 hour ago',
    type: 'announcement',
    read: false,
    linkTab: 'announcements'
  },
  {
    id: 'notif-3',
    title: 'Task Assigned',
    message: 'You were assigned to Design Awareness Poster.',
    timestamp: '3 hours ago',
    type: 'task',
    read: true,
    linkTab: 'tasks'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    actor: 'Aarav Sharma (Super Admin)',
    action: 'Created Announcement',
    target: 'Urgent: Monsoon Relief Food Drive',
    timestamp: '2026-07-22 10:12:00',
    ipAddress: '192.168.1.45'
  },
  {
    id: 'log-2',
    actor: 'Priya Deshmukh (Lawyer)',
    action: 'Uploaded Document',
    target: 'Legal Aid Handbook 2026.pdf',
    timestamp: '2026-07-21 16:30:15',
    ipAddress: '10.0.0.88'
  },
  {
    id: 'log-3',
    actor: 'System',
    action: 'Automated Database Backup',
    target: 'Full System Snapshot',
    timestamp: '2026-07-22 00:00:00',
    ipAddress: '127.0.0.1'
  }
];
