import { useState, useCallback } from 'react';
import { Meeting, CalendarSlot, PrepNote, SalesRecord } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

export interface MeetingStore {
  meetings: Meeting[];
  calendarSlots: CalendarSlot[];
  prepNotes: PrepNote[];
  salesRecords: SalesRecord[];
  isLoading: boolean;
}

export const useMeetingStore = () => {
  const { toast } = useToast();
  
  const [store, setStore] = useState<MeetingStore>({
    meetings: [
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
        date: '2024-01-25',
        time: '16:00',
        participants: ['Raj Kumar (Chennai)', 'Klaus Weber (Berlin)', 'Sarah Schmidt (Hamburg)'],
        status: 'upcoming',
        timezone: 'IST/CET',
        duration: 30
      }
    ],
    calendarSlots: [
      { id: '1', date: '2024-01-25', startTime: '09:00', endTime: '10:00', timezone: 'IST', available: true, participant: 'Raj Kumar' },
      { id: '2', date: '2024-01-25', startTime: '14:00', endTime: '15:00', timezone: 'IST', available: true, participant: 'Raj Kumar' },
      { id: '3', date: '2024-01-25', startTime: '16:30', endTime: '17:30', timezone: 'IST', available: true, participant: 'Priya Singh' },
      { id: '4', date: '2024-01-25', startTime: '09:00', endTime: '10:00', timezone: 'CET', available: true, participant: 'Klaus Weber' },
      { id: '5', date: '2024-01-25', startTime: '11:00', endTime: '12:00', timezone: 'CET', available: true, participant: 'Anna Mueller' },
    ],
    prepNotes: [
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
      }
    ],
    salesRecords: [
      { id: '1', product: 'Zoho CRM Enterprise', customerType: 'Large Enterprise', licenses: 500, revenue: 45000, month: 'December 2023', region: 'Germany' },
      { id: '2', product: 'Zoho Analytics Pro', customerType: 'Mid-Market', licenses: 150, revenue: 12000, month: 'December 2023', region: 'Germany' },
    ],
    isLoading: false
  });

  const createMeeting = useCallback(async (meetingData: Omit<Meeting, 'id'>) => {
    setStore(prev => ({ ...prev, isLoading: true }));
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newMeeting: Meeting = {
      ...meetingData,
      id: Date.now().toString(),
    };

    setStore(prev => ({
      ...prev,
      meetings: [...prev.meetings, newMeeting],
      isLoading: false
    }));

    toast({
      title: "Meeting Created",
      description: `"${meetingData.title}" has been scheduled successfully!`,
    });

    return newMeeting;
  }, [toast]);

  const updateMeeting = useCallback(async (id: string, updates: Partial<Meeting>) => {
    setStore(prev => ({ ...prev, isLoading: true }));
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setStore(prev => ({
      ...prev,
      meetings: prev.meetings.map(meeting => 
        meeting.id === id ? { ...meeting, ...updates } : meeting
      ),
      isLoading: false
    }));

    toast({
      title: "Meeting Updated",
      description: "Meeting details have been updated successfully!",
    });
  }, [toast]);

  const deleteMeeting = useCallback(async (id: string) => {
    setStore(prev => ({ ...prev, isLoading: true }));
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setStore(prev => ({
      ...prev,
      meetings: prev.meetings.filter(meeting => meeting.id !== id),
      isLoading: false
    }));

    toast({
      title: "Meeting Deleted",
      description: "Meeting has been removed from your schedule.",
      variant: "destructive"
    });
  }, [toast]);

  const acceptSuggestedSlot = useCallback(async (slotData: any) => {
    const newMeeting = await createMeeting({
      title: 'AI Suggested Meeting',
      date: slotData.date,
      time: slotData.chennaiTime,
      participants: slotData.participants,
      status: 'upcoming',
      timezone: 'IST/CET',
      duration: 30
    });

    toast({
      title: "Meeting Scheduled! 🎉",
      description: `AI found the perfect slot - ${slotData.date} at ${slotData.chennaiTime} IST`,
    });

    return newMeeting;
  }, [createMeeting, toast]);

  const generatePrepNotes = useCallback(async (meetingId: string) => {
    setStore(prev => ({ ...prev, isLoading: true }));
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const aiGeneratedNotes: PrepNote[] = [
      {
        id: Date.now().toString(),
        meetingId,
        type: 'agenda',
        content: 'AI Analysis: Focus on Q1 performance metrics and customer feedback trends',
        priority: 'high'
      },
      {
        id: (Date.now() + 1).toString(),
        meetingId,
        type: 'context',
        content: 'Revenue increased 18% from last quarter. German market showing strong adoption.',
        priority: 'medium'
      },
      {
        id: (Date.now() + 2).toString(),
        meetingId,
        type: 'reminder',
        content: 'Follow up on enterprise client mobile app performance concerns',
        priority: 'high'
      }
    ];

    setStore(prev => ({
      ...prev,
      prepNotes: [...prev.prepNotes, ...aiGeneratedNotes],
      isLoading: false
    }));

    toast({
      title: "AI Preparation Complete! 🤖",
      description: "Meeting agenda and context notes have been generated.",
    });
  }, [toast]);

  return {
    ...store,
    actions: {
      createMeeting,
      updateMeeting,
      deleteMeeting,
      acceptSuggestedSlot,
      generatePrepNotes
    }
  };
};