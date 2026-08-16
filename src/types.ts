export interface TrainingProgram {
  id: string;
  title: string;
  category: 'intensive' | 'regular' | 'workshop' | 'advanced' | 'revision';
  categoryLabel: string;
  startDate: string;
  endDate: string;
  timing: string;
  duration: string;
  price?: string;
  badge?: string;
  badgeColor?: 'red' | 'green' | 'black';
  description: string;
  features: string[];
  syllabus: string[];
  isFeatured?: boolean;
}

export interface Professor {
  id: string;
  name: string;
  title: string;
  specialization: string;
  experience: string;
  subjects: string[];
  bio: string;
  avatarIcon: 'scale' | 'book' | 'gavel' | 'shield' | 'award' | 'briefcase';
}

export interface RegistrationApplication {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  programId: string;
  programName: string;
  qualification: string;
  city: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  content: string;
  badge: string;
  isImportant?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'dates' | 'registration' | 'professors' | 'location';
}

export interface CenterInfo {
  name: string;
  tagline: string;
  address: {
    city: string;
    area: string;
    station: string;
    street: string;
    landmark: string;
    fullAddress: string;
  };
  phones: string[];
  email: string;
  whatsappNumber: string;
  workingHours: string;
  aboutStory: string;
  mission: string;
  vision: string;
  goals: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  options?: string[];
  isAudioScript?: boolean;
}

export interface AudioAdTrack {
  id: string;
  title: string;
  tone: string;
  scriptText: string;
  voiceGender: 'male';
  durationSeconds: number;
}
