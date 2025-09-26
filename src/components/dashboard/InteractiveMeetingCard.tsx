import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar, Clock, Users, TrendingUp, Edit, Trash2, Play, Eye, CheckCircle } from "lucide-react";
import { Meeting } from "@/data/mockData";
import { useState } from "react";

interface InteractiveMeetingCardProps {
  meeting: Meeting;
  onUpdateMeeting: (id: string, updates: Partial<Meeting>) => void;
  onDeleteMeeting: (id: string) => void;
  isLoading?: boolean;
}

export const InteractiveMeetingCard = ({ 
  meeting, 
  onUpdateMeeting, 
  onDeleteMeeting, 
  isLoading 
}: InteractiveMeetingCardProps) => {
  const [showDetails, setShowDetails] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const getStatusBadge = (status: Meeting['status']) => {
    switch (status) {
      case 'upcoming':
        return <Badge className="bg-primary/10 text-primary border-primary/20">Upcoming</Badge>;
      case 'completed':
        return <Badge variant="secondary">Completed</Badge>;
      case 'suggested':
        return <Badge className="bg-accent/10 text-accent border-accent/20">AI Suggested</Badge>;
    }
  };

  const getTrustColor = (score?: number) => {
    if (!score) return '';
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-primary';
    return 'text-accent';
  };

  const handleAction = async (action: string, actionFn: () => void) => {
    setActionLoading(action);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    actionFn();
    setActionLoading(null);
  };

  const handleJoinMeeting = () => {
    // Simulate joining a meeting
    onUpdateMeeting(meeting.id, { 
      outcome: 'Meeting in progress - participants joined successfully' 
    });
  };

  const handleCompleteMeeting = () => {
    onUpdateMeeting(meeting.id, { 
      status: 'completed',
      outcome: 'Meeting completed successfully with positive outcomes',
      followUps: ['Send meeting summary', 'Schedule follow-up session'],
      trustScore: Math.floor(Math.random() * 10) + 85
    });
  };

  return (
    <Card className="p-6 shadow-card hover:shadow-glow transition-all duration-300 border-l-4 border-l-primary">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-card-foreground mb-2">{meeting.title}</h3>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {meeting.date}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {meeting.time} ({meeting.timezone})
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              {meeting.duration}min
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {meeting.trustScore && (
            <div className={`flex items-center gap-1 text-sm font-medium ${getTrustColor(meeting.trustScore)}`}>
              <TrendingUp className="w-4 h-4" />
              {meeting.trustScore}%
            </div>
          )}
          {getStatusBadge(meeting.status)}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-muted-foreground mb-2">Participants:</p>
        <div className="flex flex-wrap gap-2">
          {meeting.participants.map((participant, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {participant}
            </Badge>
          ))}
        </div>
      </div>

      {meeting.outcome && (
        <div className="mb-4 p-3 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground mb-1">Outcome:</p>
          <p className="text-sm">{meeting.outcome}</p>
        </div>
      )}

      {meeting.followUps && meeting.followUps.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-muted-foreground mb-2">Follow-ups:</p>
          <ul className="space-y-1">
            {meeting.followUps.map((followUp, index) => (
              <li key={index} className="text-sm flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                {followUp}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex gap-2 flex-wrap">
        {meeting.status === 'upcoming' && (
          <>
            <Button 
              size="sm" 
              className="bg-gradient-primary"
              disabled={actionLoading === 'join'}
              onClick={() => handleAction('join', handleJoinMeeting)}
            >
              {actionLoading === 'join' ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Joining...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Join Meeting
                </>
              )}
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              disabled={actionLoading === 'complete'}
              onClick={() => handleAction('complete', handleCompleteMeeting)}
            >
              {actionLoading === 'complete' ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Completing...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark Complete
                </>
              )}
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              disabled={isLoading}
              onClick={() => onDeleteMeeting(meeting.id)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </>
        )}

        {meeting.status === 'completed' && (
          <Dialog open={showDetails} onOpenChange={setShowDetails}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                View Details
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Meeting Details: {meeting.title}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium">Date & Time</p>
                    <p className="text-sm text-muted-foreground">{meeting.date} at {meeting.time}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Duration</p>
                    <p className="text-sm text-muted-foreground">{meeting.duration} minutes</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-medium mb-2">Participants</p>
                  <div className="flex flex-wrap gap-2">
                    {meeting.participants.map((participant, index) => (
                      <Badge key={index} variant="outline">
                        {participant}
                      </Badge>
                    ))}
                  </div>
                </div>

                {meeting.outcome && (
                  <div>
                    <p className="text-sm font-medium mb-2">Meeting Outcome</p>
                    <p className="text-sm text-muted-foreground p-3 bg-muted rounded-lg">
                      {meeting.outcome}
                    </p>
                  </div>
                )}

                {meeting.followUps && (
                  <div>
                    <p className="text-sm font-medium mb-2">Action Items</p>
                    <ul className="space-y-2">
                      {meeting.followUps.map((followUp, index) => (
                        <li key={index} className="text-sm flex items-start gap-2 p-2 bg-muted rounded">
                          <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                          {followUp}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {meeting.trustScore && (
                  <div className="flex items-center justify-between p-4 bg-success/5 rounded-lg border border-success/20">
                    <div>
                      <p className="text-sm font-medium">Partnership Trust Score</p>
                      <p className="text-xs text-muted-foreground">Based on meeting outcomes and engagement</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-success">{meeting.trustScore}%</div>
                      <div className="text-xs text-success">Excellent</div>
                    </div>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </Card>
  );
};