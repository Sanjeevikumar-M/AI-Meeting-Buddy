import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Users, TrendingUp } from "lucide-react";
import { Meeting } from "@/data/mockData";

interface MeetingCardProps {
  meeting: Meeting;
}

export const MeetingCard = ({ meeting }: MeetingCardProps) => {
  const getStatusBadge = (status: Meeting['status']) => {
    switch (status) {
      case 'upcoming':
        return <Badge variant="default">Upcoming</Badge>;
      case 'completed':
        return <Badge variant="secondary">Completed</Badge>;
      case 'suggested':
        return <Badge className="bg-accent text-accent-foreground">AI Suggested</Badge>;
    }
  };

  const getTrustColor = (score?: number) => {
    if (!score) return '';
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-primary';
    return 'text-accent';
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

      <div className="flex gap-2">
        {meeting.status === 'upcoming' && (
          <>
            <Button size="sm" className="flex-1">
              Join Meeting
            </Button>
            <Button variant="outline" size="sm">
              Reschedule
            </Button>
          </>
        )}
        {meeting.status === 'suggested' && (
          <>
            <Button size="sm" className="flex-1 bg-gradient-primary">
              Accept Suggestion
            </Button>
            <Button variant="outline" size="sm">
              Modify
            </Button>
          </>
        )}
        {meeting.status === 'completed' && (
          <Button variant="outline" size="sm" className="ml-auto">
            View Details
          </Button>
        )}
      </div>
    </Card>
  );
};