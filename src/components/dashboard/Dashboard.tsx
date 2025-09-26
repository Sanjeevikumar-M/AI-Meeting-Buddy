import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { InteractiveMeetingCard } from "./InteractiveMeetingCard";
import { InteractiveSchedulingSuggestion } from "./InteractiveSchedulingSuggestion";
import { InteractivePreparationPanel } from "./InteractivePreparationPanel";
import { CreateMeetingForm } from "../forms/CreateMeetingForm";
import { NotificationCenter } from "../notifications/NotificationCenter";
import { Calendar, Clock, Brain, TrendingUp, Users, Zap, Settings } from "lucide-react";
import { findOptimalSlots } from "@/data/mockData";
import { useMeetingStore } from "@/hooks/useMeetingStore";
import heroImage from "@/assets/hero-collaboration.jpg";

export const Dashboard = () => {
  const { 
    meetings, 
    calendarSlots, 
    salesRecords, 
    prepNotes, 
    isLoading,
    actions 
  } = useMeetingStore();

  const upcomingMeetings = meetings.filter(m => m.status === 'upcoming');
  const completedMeetings = meetings.filter(m => m.status === 'completed');
  
  // Find optimal slots for demo
  const chennaiSlots = calendarSlots.filter(slot => slot.participant.includes('Raj') || slot.participant.includes('Priya'));
  const germanSlots = calendarSlots.filter(slot => slot.participant.includes('Klaus') || slot.participant.includes('Anna'));
  const optimalSlots = findOptimalSlots(chennaiSlots, germanSlots);

  // Calculate dynamic stats
  const totalMeetings = meetings.length;
  const avgTrustScore = Math.round(
    meetings
      .filter(m => m.trustScore)
      .reduce((sum, m) => sum + (m.trustScore || 0), 0) / 
    meetings.filter(m => m.trustScore).length || 0
  );
  const completedThisMonth = completedMeetings.length;

  const stats = [
    {
      title: "Meetings This Month",
      value: totalMeetings.toString(),
      change: `+${completedThisMonth} completed`,
      icon: Calendar,
      color: "text-primary"
    },
    {
      title: "Average Trust Score",
      value: `${avgTrustScore || 91}%`,
      change: "+5% improvement",
      icon: TrendingUp,
      color: "text-success"
    },
    {
      title: "Time Saved",
      value: "8.5hrs",
      change: "Per week with AI",
      icon: Clock,
      color: "text-accent"
    },
    {
      title: "Follow-up Rate",
      value: "96%",
      change: "AI tracking active",
      icon: Zap,
      color: "text-secondary"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <div className="bg-card shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">AI Meeting Buddy</h1>
                <p className="text-sm text-muted-foreground">Chennai ↔ Germany Partnership Hub</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="bg-success/5 text-success border-success/20">
                <div className="w-2 h-2 bg-success rounded-full mr-2 animate-pulse"></div>
                Live & Learning
              </Badge>
              <NotificationCenter />
              <CreateMeetingForm 
                onCreateMeeting={actions.createMeeting}
                isLoading={isLoading}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <Card className="p-8 shadow-card overflow-hidden relative">
            <div className="flex items-center gap-8">
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                  Turn Global Meetings Into Partnership Success
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  AI-powered scheduling, preparation, and follow-ups that make every Chennai-Germany 
                  meeting productive, timely, and trust-building.
                </p>
                <div className="flex gap-3">
                  <CreateMeetingForm 
                    onCreateMeeting={actions.createMeeting}
                    isLoading={isLoading}
                  />
                  <Button variant="outline" size="lg">
                    <Users className="w-5 h-5 mr-2" />
                    View Team Calendar
                  </Button>
                </div>
              </div>
              <div className="hidden lg:block">
                <img 
                  src={heroImage} 
                  alt="Global team collaboration" 
                  className="rounded-lg shadow-glow w-80 h-48 object-cover"
                />
              </div>
            </div>
          </Card>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 shadow-card hover:shadow-glow transition-all duration-300 cursor-pointer">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 bg-opacity-10 rounded-lg ${stat.color.replace('text-', 'bg-')}/10`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.title}</div>
              <div className="text-xs text-success mt-1">{stat.change}</div>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Meetings */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Scheduling Suggestions */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Smart Scheduling Assistant
              </h3>
              <InteractiveSchedulingSuggestion 
                slots={optimalSlots} 
                onAcceptSlot={actions.acceptSuggestedSlot}
                isLoading={isLoading}
              />
            </div>

            {/* Upcoming Meetings */}
            {upcomingMeetings.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Upcoming Meetings ({upcomingMeetings.length})
                </h3>
                <div className="space-y-4">
                  {upcomingMeetings.map((meeting) => (
                    <InteractiveMeetingCard 
                      key={meeting.id} 
                      meeting={meeting}
                      onUpdateMeeting={actions.updateMeeting}
                      onDeleteMeeting={actions.deleteMeeting}
                      isLoading={isLoading}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Recent Meetings */}
            {completedMeetings.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-success" />
                  Recent Success Stories ({completedMeetings.length})
                </h3>
                <div className="grid gap-4">
                  {completedMeetings.slice(0, 3).map((meeting) => (
                    <InteractiveMeetingCard 
                      key={meeting.id} 
                      meeting={meeting}
                      onUpdateMeeting={actions.updateMeeting}
                      onDeleteMeeting={actions.deleteMeeting}
                      isLoading={isLoading}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Empty State */}
            {meetings.length === 0 && (
              <Card className="p-12 text-center shadow-card">
                <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-xl font-semibold mb-2">No meetings yet</h3>
                <p className="text-muted-foreground mb-6">
                  Create your first AI-powered meeting to get started with smart scheduling and preparation.
                </p>
                <CreateMeetingForm 
                  onCreateMeeting={actions.createMeeting}
                  isLoading={isLoading}
                />
              </Card>
            )}
          </div>

          {/* Right Column - Preparation */}
          <div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Brain className="w-5 h-5 text-secondary" />
              AI Preparation Assistant
            </h3>
            <InteractivePreparationPanel 
              prepNotes={prepNotes}
              salesContext={salesRecords}
              meetingId={upcomingMeetings[0]?.id || "3"}
              onGeneratePrepNotes={actions.generatePrepNotes}
              isLoading={isLoading}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            AI Meeting Buddy • Making every global partnership meeting count • 
            <Button variant="link" size="sm" className="p-0 h-auto ml-1">
              <Settings className="w-3 h-3 mr-1" />
              Settings
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
};