import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MeetingCard } from "./MeetingCard";
import { SchedulingSuggestion } from "./SchedulingSuggestion";
import { PreparationPanel } from "./PreparationPanel";
import { Calendar, Clock, Brain, TrendingUp, Users, Zap } from "lucide-react";
import { pastMeetings, calendarSlots, salesRecords, prepNotes, findOptimalSlots } from "@/data/mockData";
import heroImage from "@/assets/hero-collaboration.jpg";

export const Dashboard = () => {
  const upcomingMeetings = pastMeetings.filter(m => m.status === 'upcoming');
  const completedMeetings = pastMeetings.filter(m => m.status === 'completed');
  
  // Find optimal slots for demo
  const chennaiSlots = calendarSlots.filter(slot => slot.participant.includes('Raj') || slot.participant.includes('Priya'));
  const germanSlots = calendarSlots.filter(slot => slot.participant.includes('Klaus') || slot.participant.includes('Anna'));
  const optimalSlots = findOptimalSlots(chennaiSlots, germanSlots);

  const stats = [
    {
      title: "Meetings This Month",
      value: "12",
      change: "+3 from last month",
      icon: Calendar,
      color: "text-primary"
    },
    {
      title: "Average Trust Score",
      value: "91%",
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
                <div className="w-2 h-2 bg-success rounded-full mr-2"></div>
                All Systems Active
              </Badge>
              <Button>
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Meeting
              </Button>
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
                  <Button size="lg" className="bg-gradient-primary">
                    <Zap className="w-5 h-5 mr-2" />
                    Schedule Smart Meeting
                  </Button>
                  <Button variant="outline" size="lg">
                    <Users className="w-5 h-5 mr-2" />
                    View Team Availability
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
            <Card key={index} className="p-6 shadow-card">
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
                Smart Scheduling
              </h3>
              <SchedulingSuggestion slots={optimalSlots} />
            </div>

            {/* Upcoming Meetings */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Upcoming Meetings
              </h3>
              <div className="space-y-4">
                {upcomingMeetings.map((meeting) => (
                  <MeetingCard key={meeting.id} meeting={meeting} />
                ))}
              </div>
            </div>

            {/* Recent Meetings */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-success" />
                Recent Success Stories
              </h3>
              <div className="grid gap-4">
                {completedMeetings.slice(0, 2).map((meeting) => (
                  <MeetingCard key={meeting.id} meeting={meeting} />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Preparation */}
          <div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Brain className="w-5 h-5 text-secondary" />
              AI Preparation Assistant
            </h3>
            <PreparationPanel 
              prepNotes={prepNotes}
              salesContext={salesRecords}
              meetingId="3"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            AI Meeting Buddy • Making every global partnership meeting count
          </p>
        </div>
      </div>
    </div>
  );
};