// Mock data for AI Meeting Buddy demo

export interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  participants: string[];
  status: 'upcoming' | 'completed' | 'suggested';
  timezone: string;
  duration: number;
  outcome?: string;
  followUps?: string[];
  trustScore?: number;
}

export interface CalendarSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  timezone: string;
  available: boolean;
  participant: string;
}

export interface SalesRecord {
  id: string;
  product: string;
  customerType: string;
  licenses: number;
  revenue: number;
  month: string;
  region: string;
}

export interface PrepNote {
  id: string;
  meetingId: string;
  type: 'agenda' | 'context' | 'reminder';
  content: string;
  priority: 'high' | 'medium' | 'low';
}

export const pastMeetings: Meeting[] = [
  {
    id: '1',
    title: 'Q4 Sales Review & Strategy',
    date: '2024-01-15',
    time: '14:30',
    participants: ['Raj Kumar (Chennai)', 'Klaus Weber (Berlin)'],
    status: 'completed',
    timezone: 'IST/CET',
    duration: 60,
    outcome: 'Agreed on 25% increase in Q4 targets. New enterprise pricing approved.',
    followUps: ['Send updated pricing sheet by Jan 20', 'Schedule customer demos for Feb'],
    trustScore: 92
  },
  {
    id: '2',
    title: 'Product Roadmap Discussion',
    date: '2024-01-08',
    time: '11:00',
    participants: ['Priya Singh (Chennai)', 'Anna Mueller (Munich)'],
    status: 'completed',
    timezone: 'IST/CET',
    duration: 45,
    outcome: 'Finalized AI features for Q2 release. German market feedback incorporated.',
    followUps: ['Technical spec review', 'Localization requirements document'],
    trustScore: 89
  },
  {
    id: '3',
    title: 'Weekly Sync - Customer Feedback',
    date: '2024-01-22',
    time: '16:00',
    participants: ['Raj Kumar (Chennai)', 'Klaus Weber (Berlin)', 'Sarah Schmidt (Hamburg)'],
    status: 'upcoming',
    timezone: 'IST/CET',
    duration: 30
  }
];

export const calendarSlots: CalendarSlot[] = [
  // Chennai team availability (IST)
  { id: '1', date: '2024-01-25', startTime: '09:00', endTime: '10:00', timezone: 'IST', available: true, participant: 'Raj Kumar' },
  { id: '2', date: '2024-01-25', startTime: '14:00', endTime: '15:00', timezone: 'IST', available: true, participant: 'Raj Kumar' },
  { id: '3', date: '2024-01-25', startTime: '16:30', endTime: '17:30', timezone: 'IST', available: true, participant: 'Priya Singh' },
  
  // German team availability (CET)
  { id: '4', date: '2024-01-25', startTime: '09:00', endTime: '10:00', timezone: 'CET', available: true, participant: 'Klaus Weber' },
  { id: '5', date: '2024-01-25', startTime: '11:00', endTime: '12:00', timezone: 'CET', available: true, participant: 'Anna Mueller' },
  { id: '6', date: '2024-01-25', startTime: '14:00', endTime: '15:00', timezone: 'CET', available: false, participant: 'Klaus Weber' },
];

export const salesRecords: SalesRecord[] = [
  { id: '1', product: 'Zoho CRM Enterprise', customerType: 'Large Enterprise', licenses: 500, revenue: 45000, month: 'December 2023', region: 'Germany' },
  { id: '2', product: 'Zoho Analytics Pro', customerType: 'Mid-Market', licenses: 150, revenue: 12000, month: 'December 2023', region: 'Germany' },
  { id: '3', product: 'Zoho Workplace', customerType: 'SMB', licenses: 80, revenue: 4800, month: 'January 2024', region: 'Austria' },
  { id: '4', product: 'Zoho CRM Plus', customerType: 'Enterprise', licenses: 300, revenue: 28000, month: 'January 2024', region: 'Switzerland' },
];

export const prepNotes: PrepNote[] = [
  {
    id: '1',
    meetingId: '3',
    type: 'agenda',
    content: 'Review customer satisfaction scores from German market',
    priority: 'high'
  },
  {
    id: '2',
    meetingId: '3',
    type: 'context',
    content: 'Previous meeting: Agreed on 25% Q4 target increase, pricing approved',
    priority: 'medium'
  },
  {
    id: '3',
    meetingId: '3',
    type: 'reminder',
    content: 'Klaus mentioned enterprise client feedback on mobile app performance',
    priority: 'high'
  }
];

// Helper function to find optimal meeting slots
export const findOptimalSlots = (chennaiSlots: CalendarSlot[], germanSlots: CalendarSlot[]) => {
  const optimalSlots = [];
  
  for (const chennaiSlot of chennaiSlots) {
    for (const germanSlot of germanSlots) {
      if (chennaiSlot.date === germanSlot.date && 
          chennaiSlot.available && germanSlot.available) {
        // Convert times to check overlap (simplified for demo)
        const chennaiStart = parseInt(chennaiSlot.startTime.split(':')[0]);
        const germanStart = parseInt(germanSlot.startTime.split(':')[0]);
        
        // IST is UTC+5:30, CET is UTC+1, so IST is 4.5 hours ahead
        const timeDiff = 4.5;
        const adjustedChennaiTime = chennaiStart - timeDiff;
        
        if (Math.abs(adjustedChennaiTime - germanStart) < 1) {
          optimalSlots.push({
            date: chennaiSlot.date,
            chennaiTime: chennaiSlot.startTime,
            germanTime: germanSlot.startTime,
            participants: [chennaiSlot.participant, germanSlot.participant]
          });
        }
      }
    }
  }
  
  return optimalSlots;
};