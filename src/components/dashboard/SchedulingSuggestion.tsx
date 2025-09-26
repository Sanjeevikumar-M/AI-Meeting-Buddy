import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Globe, Zap, Users } from "lucide-react";

interface OptimalSlot {
  date: string;
  chennaiTime: string;
  germanTime: string;
  participants: string[];
}

interface SchedulingSuggestionProps {
  slots: OptimalSlot[];
}

export const SchedulingSuggestion = ({ slots }: SchedulingSuggestionProps) => {
  if (slots.length === 0) {
    return (
      <Card className="p-6 shadow-card">
        <div className="text-center text-muted-foreground">
          <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>No optimal slots found for the selected timeframe</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 shadow-card hover:shadow-glow transition-all duration-300 bg-gradient-subtle">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Zap className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-lg">AI Meeting Suggestions</h3>
          <p className="text-sm text-muted-foreground">Optimal times across Chennai & Germany</p>
        </div>
      </div>

      <div className="space-y-3">
        {slots.slice(0, 3).map((slot, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-card rounded-lg border shadow-sm">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-sm font-medium">{slot.date}</p>
                <Badge variant="outline" className="mt-1 text-xs">
                  Today
                </Badge>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="text-center">
                  <div className="flex items-center gap-1 text-sm font-medium">
                    <Globe className="w-3 h-3" />
                    Chennai
                  </div>
                  <p className="text-lg font-semibold text-primary">{slot.chennaiTime}</p>
                  <p className="text-xs text-muted-foreground">IST</p>
                </div>
                
                <div className="w-px h-8 bg-border"></div>
                
                <div className="text-center">
                  <div className="flex items-center gap-1 text-sm font-medium">
                    <Globe className="w-3 h-3" />
                    Germany
                  </div>
                  <p className="text-lg font-semibold text-primary">{slot.germanTime}</p>
                  <p className="text-xs text-muted-foreground">CET</p>
                </div>
              </div>
              
              <div className="ml-4">
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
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

            <div className="flex gap-2">
              <Button 
                size="sm" 
                className={index === 0 ? "bg-gradient-primary" : ""}
                variant={index === 0 ? "default" : "outline"}
              >
                {index === 0 ? "Best Match" : "Select"}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-success/5 border border-success/20 rounded-lg">
        <p className="text-sm text-success font-medium">
          💡 AI Insight: Morning slots show 23% higher engagement rates for cross-timezone meetings
        </p>
      </div>
    </Card>
  );
};