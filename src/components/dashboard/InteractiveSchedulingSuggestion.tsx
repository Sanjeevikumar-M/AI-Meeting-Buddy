import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Globe, Zap, Users, CheckCircle, Calendar } from "lucide-react";
import { useState } from "react";

interface OptimalSlot {
  date: string;
  chennaiTime: string;
  germanTime: string;
  participants: string[];
  id?: string;
}

interface InteractiveSchedulingSuggestionProps {
  slots: OptimalSlot[];
  onAcceptSlot: (slot: OptimalSlot) => void;
  isLoading?: boolean;
}

export const InteractiveSchedulingSuggestion = ({ 
  slots, 
  onAcceptSlot, 
  isLoading 
}: InteractiveSchedulingSuggestionProps) => {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [acceptedSlots, setAcceptedSlots] = useState<Set<string>>(new Set());

  if (slots.length === 0) {
    return (
      <Card className="p-6 shadow-card">
        <div className="text-center text-muted-foreground">
          <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>No optimal slots found for the selected timeframe</p>
          <Button variant="outline" className="mt-4">
            <Calendar className="w-4 h-4 mr-2" />
            Expand Search Range
          </Button>
        </div>
      </Card>
    );
  }

  const handleAcceptSlot = (slot: OptimalSlot, index: number) => {
    const slotId = `${slot.date}-${slot.chennaiTime}-${index}`;
    setSelectedSlot(slotId);
    setAcceptedSlots(prev => new Set([...prev, slotId]));
    onAcceptSlot({ ...slot, id: slotId });
  };

  const getEngagementScore = (index: number) => {
    const scores = [98, 94, 87]; // Mock engagement scores
    return scores[index] || 85;
  };

  const getOptimalityReason = (index: number) => {
    const reasons = [
      "Peak productivity hours for both regions",
      "Minimal timezone disruption",
      "Good availability overlap"
    ];
    return reasons[index] || "Available slot";
  };

  return (
    <Card className="p-6 shadow-card hover:shadow-glow transition-all duration-300 bg-gradient-subtle">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Zap className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-lg">AI Meeting Suggestions</h3>
          <p className="text-sm text-muted-foreground">Optimized for Chennai ↔ Germany collaboration</p>
        </div>
      </div>

      <div className="space-y-4">
        {slots.slice(0, 3).map((slot, index) => {
          const slotId = `${slot.date}-${slot.chennaiTime}-${index}`;
          const isSelected = selectedSlot === slotId;
          const isAccepted = acceptedSlots.has(slotId);
          const engagementScore = getEngagementScore(index);
          
          return (
            <div 
              key={index} 
              className={`relative p-4 rounded-lg border-2 transition-all duration-300 ${
                isAccepted 
                  ? 'bg-success/5 border-success/40 shadow-md' 
                  : isSelected 
                    ? 'bg-primary/5 border-primary/40 shadow-md' 
                    : 'bg-card border-border hover:border-primary/30 hover:shadow-sm'
              }`}
            >
              {isAccepted && (
                <div className="absolute -top-2 -right-2 bg-success text-success-foreground rounded-full p-1">
                  <CheckCircle className="w-4 h-4" />
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-sm font-medium mb-1">{slot.date}</p>
                    <Badge variant="outline" className="text-xs">
                      {index === 0 ? 'Today' : 'Tomorrow'}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="flex items-center gap-1 text-sm font-medium mb-1">
                        <Globe className="w-3 h-3" />
                        Chennai
                      </div>
                      <p className="text-xl font-bold text-primary">{slot.chennaiTime}</p>
                      <p className="text-xs text-muted-foreground">IST</p>
                    </div>
                    
                    <div className="w-px h-12 bg-border"></div>
                    
                    <div className="text-center">
                      <div className="flex items-center gap-1 text-sm font-medium mb-1">
                        <Globe className="w-3 h-3" />
                        Germany
                      </div>
                      <p className="text-xl font-bold text-primary">{slot.germanTime}</p>
                      <p className="text-xs text-muted-foreground">CET</p>
                    </div>
                  </div>
                  
                  <div className="ml-6">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                      <Users className="w-3 h-3" />
                      Participants
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {slot.participants.map((participant, pIndex) => (
                        <Badge key={pIndex} variant="secondary" className="text-xs">
                          {participant}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-right space-y-2">
                  <div className="flex items-center gap-2">
                    <div className={`text-right ${engagementScore >= 95 ? 'text-success' : engagementScore >= 90 ? 'text-primary' : 'text-accent'}`}>
                      <div className="text-lg font-bold">{engagementScore}%</div>
                      <div className="text-xs">Engagement</div>
                    </div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    disabled={isLoading || isAccepted}
                    onClick={() => handleAcceptSlot(slot, index)}
                    className={
                      isAccepted 
                        ? "bg-success hover:bg-success/90" 
                        : index === 0 
                          ? "bg-gradient-primary" 
                          : ""
                    }
                    variant={index === 0 && !isAccepted ? "default" : isAccepted ? "default" : "outline"}
                  >
                    {isLoading && isSelected ? (
                      <>
                        <Clock className="w-4 h-4 mr-2 animate-spin" />
                        Scheduling...
                      </>
                    ) : isAccepted ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Scheduled
                      </>
                    ) : index === 0 ? (
                      "Best Match"
                    ) : (
                      "Select"
                    )}
                  </Button>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-border/50">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{getOptimalityReason(index)}</span>
                  {index === 0 && (
                    <Badge className="bg-accent/10 text-accent border-accent/20">
                      AI Recommended
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start gap-3">
          <Zap className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-primary mb-1">AI Insights</p>
            <p className="text-sm text-muted-foreground">
              Morning slots show 23% higher engagement. Chennai 9-11 AM aligns perfectly with Germany 4:30-6:30 AM productive hours.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};