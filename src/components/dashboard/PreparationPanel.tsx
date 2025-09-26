import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, AlertCircle, Lightbulb, TrendingUp, DollarSign } from "lucide-react";
import { PrepNote, SalesRecord } from "@/data/mockData";

interface PreparationPanelProps {
  prepNotes: PrepNote[];
  salesContext: SalesRecord[];
  meetingId: string;
}

export const PreparationPanel = ({ prepNotes, salesContext, meetingId }: PreparationPanelProps) => {
  const currentNotes = prepNotes.filter(note => note.meetingId === meetingId);
  
  const getPriorityIcon = (priority: PrepNote['priority']) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="w-4 h-4 text-destructive" />;
      case 'medium':
        return <FileText className="w-4 h-4 text-accent" />;
      case 'low':
        return <Lightbulb className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const totalRevenue = salesContext.reduce((sum, record) => sum + record.revenue, 0);
  const totalLicenses = salesContext.reduce((sum, record) => sum + record.licenses, 0);

  return (
    <Card className="p-6 shadow-card">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-secondary/10 rounded-lg">
          <FileText className="w-5 h-5 text-secondary" />
        </div>
        <div>
          <h3 className="font-semibold text-lg">Meeting Preparation</h3>
          <p className="text-sm text-muted-foreground">AI-generated context & agenda</p>
        </div>
      </div>

      {/* Sales Context */}
      <div className="mb-6">
        <h4 className="font-medium mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          Recent Sales Performance
        </h4>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="p-3 bg-success/5 border border-success/20 rounded-lg">
            <div className="text-2xl font-bold text-success">${totalRevenue.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Total Revenue</div>
          </div>
          <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="text-2xl font-bold text-primary">{totalLicenses}</div>
            <div className="text-sm text-muted-foreground">Licenses Sold</div>
          </div>
        </div>
        
        <div className="space-y-2">
          {salesContext.slice(0, 2).map((record, index) => (
            <div key={record.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-medium text-sm">{record.product}</p>
                <p className="text-xs text-muted-foreground">{record.customerType} • {record.region}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-sm">${record.revenue.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">{record.licenses} licenses</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Preparation Notes */}
      <div className="mb-6">
        <h4 className="font-medium mb-3">Meeting Notes & Agenda</h4>
        <div className="space-y-3">
          {currentNotes.map((note) => (
            <div key={note.id} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
              {getPriorityIcon(note.priority)}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline" className="text-xs capitalize">
                    {note.type}
                  </Badge>
                  <Badge 
                    variant={note.priority === 'high' ? 'destructive' : 'secondary'} 
                    className="text-xs capitalize"
                  >
                    {note.priority}
                  </Badge>
                </div>
                <p className="text-sm">{note.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="p-4 bg-gradient-primary/5 border border-primary/20 rounded-lg mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb className="w-4 h-4 text-primary" />
          <span className="font-medium text-sm">AI Recommendations</span>
        </div>
        <ul className="text-sm space-y-1">
          <li>• Highlight 15% revenue growth from Q4 performance</li>
          <li>• Address mobile app feedback mentioned in previous meeting</li>
          <li>• Discuss enterprise client expansion opportunities</li>
        </ul>
      </div>

      <Button className="w-full bg-gradient-success">
        <FileText className="w-4 h-4 mr-2" />
        Generate Full Agenda
      </Button>
    </Card>
  );
};