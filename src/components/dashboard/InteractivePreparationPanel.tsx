import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FileText, AlertCircle, Lightbulb, TrendingUp, DollarSign, Brain, Sparkles, Clock } from "lucide-react";
import { PrepNote, SalesRecord } from "@/data/mockData";
import { useState } from "react";

interface InteractivePreparationPanelProps {
  prepNotes: PrepNote[];
  salesContext: SalesRecord[];
  meetingId: string;
  onGeneratePrepNotes: (meetingId: string) => void;
  isLoading?: boolean;
}

export const InteractivePreparationPanel = ({ 
  prepNotes, 
  salesContext, 
  meetingId,
  onGeneratePrepNotes,
  isLoading 
}: InteractivePreparationPanelProps) => {
  const [generatingNotes, setGeneratingNotes] = useState(false);
  const [aiProgress, setAiProgress] = useState(0);
  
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

  const handleGenerateNotes = async () => {
    setGeneratingNotes(true);
    setAiProgress(0);
    
    // Simulate AI processing with progress
    const interval = setInterval(() => {
      setAiProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    await onGeneratePrepNotes(meetingId);
    
    clearInterval(interval);
    setAiProgress(100);
    setTimeout(() => {
      setGeneratingNotes(false);
      setAiProgress(0);
    }, 500);
  };

  const getPreparationCompleteness = () => {
    const hasAgenda = currentNotes.some(note => note.type === 'agenda');
    const hasContext = currentNotes.some(note => note.type === 'context');
    const hasReminders = currentNotes.some(note => note.type === 'reminder');
    const hasSalesData = salesContext.length > 0;
    
    const completedItems = [hasAgenda, hasContext, hasReminders, hasSalesData].filter(Boolean).length;
    return (completedItems / 4) * 100;
  };

  return (
    <Card className="p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-secondary/10 rounded-lg">
            <Brain className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">AI Preparation Assistant</h3>
            <p className="text-sm text-muted-foreground">Smart context & agenda generation</p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-sm font-medium">{Math.round(getPreparationCompleteness())}% Ready</div>
          <Progress value={getPreparationCompleteness()} className="w-20 h-2 mt-1" />
        </div>
      </div>

      {/* AI Generation Status */}
      {generatingNotes && (
        <div className="mb-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-primary/10 rounded-full">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            </div>
            <div>
              <p className="font-medium text-sm">AI is analyzing meeting context...</p>
              <p className="text-xs text-muted-foreground">Processing sales data and historical insights</p>
            </div>
          </div>
          <Progress value={aiProgress} className="h-2" />
          <p className="text-xs text-muted-foreground mt-2">{Math.round(aiProgress)}% complete</p>
        </div>
      )}

      {/* Sales Context */}
      <div className="mb-6">
        <h4 className="font-medium mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          Recent Sales Performance
        </h4>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="p-3 bg-success/5 border border-success/20 rounded-lg hover:shadow-sm transition-all">
            <div className="text-2xl font-bold text-success">${totalRevenue.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Total Revenue</div>
            <div className="text-xs text-success mt-1">+18% from last quarter</div>
          </div>
          <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg hover:shadow-sm transition-all">
            <div className="text-2xl font-bold text-primary">{totalLicenses}</div>
            <div className="text-sm text-muted-foreground">Licenses Sold</div>
            <div className="text-xs text-primary mt-1">+12% growth rate</div>
          </div>
        </div>
        
        <div className="space-y-2">
          {salesContext.slice(0, 2).map((record, index) => (
            <div key={record.id} className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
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
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium">Meeting Notes & Agenda</h4>
          {currentNotes.length === 0 && (
            <Badge variant="outline" className="text-xs">
              No notes yet
            </Badge>
          )}
        </div>
        
        {currentNotes.length > 0 ? (
          <div className="space-y-3">
            {currentNotes.map((note) => (
              <div key={note.id} className="flex items-start gap-3 p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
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
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No preparation notes yet</p>
            <p className="text-xs">Generate AI-powered meeting context below</p>
          </div>
        )}
      </div>

      {/* AI Recommendations - Show when notes exist */}
      {currentNotes.length > 0 && (
        <div className="p-4 bg-gradient-primary/5 border border-primary/20 rounded-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-4 h-4 text-primary" />
            <span className="font-medium text-sm">AI Recommendations</span>
          </div>
          <ul className="text-sm space-y-1">
            <li>• Highlight {Math.round((totalRevenue / 100000) * 15)}% revenue growth from Q4 performance</li>
            <li>• Address mobile app feedback mentioned in previous meeting</li>
            <li>• Discuss enterprise client expansion opportunities in {salesContext[0]?.region}</li>
          </ul>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button 
          className="w-full bg-gradient-success"
          onClick={handleGenerateNotes}
          disabled={generatingNotes || isLoading}
        >
          {generatingNotes ? (
            <>
              <Clock className="w-4 h-4 mr-2 animate-spin" />
              AI Generating Notes...
            </>
          ) : (
            <>
              <Brain className="w-4 h-4 mr-2" />
              Generate AI Meeting Prep
            </>
          )}
        </Button>
        
        {currentNotes.length > 0 && (
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm">
              <FileText className="w-4 h-4 mr-2" />
              Export Agenda
            </Button>
            <Button variant="outline" size="sm">
              <DollarSign className="w-4 h-4 mr-2" />
              Sales Report
            </Button>
          </div>
        )}
      </div>

      {/* Trust Building Tip */}
      <div className="mt-4 p-3 bg-accent/5 border border-accent/20 rounded-lg">
        <div className="flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-accent mt-0.5" />
          <div>
            <p className="text-xs font-medium text-accent">Partnership Tip</p>
            <p className="text-xs text-muted-foreground">
              Prepared meetings show 34% higher trust scores. Start with previous outcomes to build continuity.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};