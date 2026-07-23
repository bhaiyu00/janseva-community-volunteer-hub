export type UserRole = 
  | 'Member' 
  | 'Volunteer' 
  | 'Coordinator' 
  | 'Lawyer' 
  | 'Medical Volunteer' 
  | 'Admin' 
  | 'Super Admin';

export type AvailabilityStatus = 'Available' | 'Busy' | 'Need Help' | 'Traveling';

export type TaskCategory = 
  | 'Poster Design' 
  | 'Social Media' 
  | 'Photography' 
  | 'Documentation' 
  | 'Food Distribution' 
  | 'Medical Support' 
  | 'Legal Desk';

export type LanguageCode = 'en' | 'hi' | 'mr' | 'bn' | 'ta' | 'es';

export type BadgeType = 'Volunteer' | 'Organizer' | 'Designer' | 'Speaker' | 'Helper' | 'Top Contributor';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  city: string;
  skills: string[];
  languages: string[];
  interests: string[];
  badges: BadgeType[];
  volunteerHistoryCount: number;
  qrCode: string;
  phone: string;
  verified: boolean;
  joinedDate: string;
}

export interface DailyAttendance {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  date: string;
  time: string;
  city: string;
  availability: AvailabilityStatus;
  statusNote: string;
  markedViaQR?: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  assignedToId?: string;
  assignedToName?: string;
  status: 'Open' | 'In Progress' | 'Completed';
  createdBy: string;
  dueDate: string;
  proofUrl?: string;
  proofNote?: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
}

export interface CommunityEvent {
  id: string;
  title: string;
  description: string;
  category: 'Gathering' | 'Meeting' | 'Volunteer Session' | 'Awareness Program';
  date: string; // YYYY-MM-DD
  time: string;
  location: string;
  city: string;
  organizer: string;
  rsvps: string[]; // user IDs
  maxParticipants?: number;
}

export interface FeedPost {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorRole: UserRole;
  timestamp: string;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'document';
  documentName?: string;
  likes: string[]; // user IDs
  reactions: { [type: string]: number };
  comments: PostComment[];
  shares: number;
  tags: string[];
}

export interface PostComment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  timestamp: string;
  text: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'Important Notice' | 'Meeting Reminder' | 'Document Update' | 'Volunteer Requirement';
  postedBy: string;
  date: string;
  isUrgent?: boolean;
}

export interface VolunteerRequest {
  id: string;
  roleNeeded: 'Photographer' | 'Driver' | 'Designer' | 'Translator' | 'Lawyer' | 'Doctor' | 'General Helper';
  title: string;
  description: string;
  location: string;
  date: string;
  helpersAssigned: string[]; // user IDs
  requiredCount: number;
  contactPerson: string;
  phone: string;
}

export interface DocumentResource {
  id: string;
  title: string;
  category: 'PDFs' | 'Notices' | 'Posters' | 'Images' | 'Training Material' | 'Legal' | 'Medical';
  fileUrl: string;
  fileSize: string;
  fileType: string;
  uploadedBy: string;
  uploadDate: string;
  downloadsCount: number;
  tags: string[];
}

export interface LegalAidContact {
  id: string;
  name: string;
  specialty: string;
  city: string;
  phone: string;
  email: string;
  availability: string;
  isVolunteer: boolean;
}

export interface MedicalDirectoryItem {
  id: string;
  name: string;
  type: 'Doctor' | 'Hospital' | 'Clinic' | 'First Aid Center';
  specialty?: string;
  address: string;
  city: string;
  phone: string;
  emergency24x7: boolean;
}

export interface LiveChatMessage {
  id: string;
  channelId: string; // 'general', 'coordinators', 'volunteers', or 'pm_<userId>'
  senderId: string;
  senderName: string;
  senderAvatar: string;
  senderRole: UserRole;
  text: string;
  timestamp: string;
  attachmentUrl?: string;
}

export interface ForumTopic {
  id: string;
  title: string;
  content: string;
  authorName: string;
  authorAvatar: string;
  category: 'Questions' | 'Suggestions' | 'Ideas';
  isPinned: boolean;
  upvotes: string[];
  repliesCount: number;
  createdAt: string;
}

export interface Poll {
  id: string;
  question: string;
  options: { id: string; text: string; votes: string[] }[]; // votes = user IDs
  createdBy: string;
  isAnonymous: boolean;
  isClosed: boolean;
  createdAt: string;
}

export interface FeedbackTicket {
  id: string;
  type: 'Problem' | 'Suggestion' | 'Bug Report' | 'Idea';
  title: string;
  description: string;
  submittedBy: string;
  status: 'Pending' | 'Under Review' | 'Resolved';
  date: string;
  adminResponse?: string;
}

export interface ResourceInventory {
  id: string;
  itemName: 'Water Containers' | 'Food Packs' | 'Medicines' | 'Banners & Posters' | 'Speakers & Mic' | 'Vehicles';
  category: string;
  availableQty: number;
  requestedQty: number;
  unit: string;
  location: string;
  lastUpdated: string;
}

export interface DonationRecord {
  id: string;
  donorName: string;
  type: 'Cash' | 'In-Kind' | 'Bank Transfer';
  amountOrItem: string;
  purpose: string;
  date: string;
  status: 'Received' | 'Allocated';
  recordedBy: string;
}

export interface ExpenseRecord {
  id: string;
  title: string;
  category: 'Event Logistics' | 'Food & Water' | 'Printing & Banners' | 'Medical Supplies' | 'Transportation' | 'Miscellaneous';
  amount: number;
  receiptUrl?: string;
  date: string;
  approvedBy: string;
}

export interface MediaItem {
  id: string;
  title: string;
  type: 'photo' | 'video';
  url: string;
  album: string;
  tags: string[];
  uploadedBy: string;
  date: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'announcement' | 'task' | 'volunteer' | 'chat' | 'system';
  read: boolean;
  linkTab?: string;
}

export interface AuditLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
  ipAddress: string;
}
