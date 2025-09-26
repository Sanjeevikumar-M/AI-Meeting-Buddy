import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface TrustDataPoint {
  date: string;
  score: number;
  meetings: number;
}

export const TrustScoreChart = () => {
  const trustData: TrustDataPoint[] = [
    { date: '2024-01-01', score: 78, meetings: 2 },
    { date: '2024-01-08', score: 82, meetings: 3 },
    { date: '2024-01-15', score: 89, meetings: 4 },
    { date: '2024-01-22', score: 91, meetings: 3 },
    { date: '2024-01-25', score: 92, meetings: 2 },
  ];

  const currentScore = trustData[trustData.length - 1]?.score || 0;
  const previousScore = trustData[trustData.length - 2]?.score || 0;
  const scoreDiff = currentScore - previousScore;

  const getTrendIcon = () => {
    if (scoreDiff > 0) return <TrendingUp className="w-4 h-4 text-success" />;
    if (scoreDiff < 0) return <TrendingDown className="w-4 h-4 text-destructive" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-primary';
    if (score >= 70) return 'text-accent';
    return 'text-destructive';
  };

  return (
    <Card className="p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-lg">Partnership Trust Score</h3>
          <p className="text-sm text-muted-foreground">Chennai ↔ Germany collaboration health</p>
        </div>
        <div className="text-right">
          <div className={`text-3xl font-bold ${getScoreColor(currentScore)}`}>
            {currentScore}%
          </div>
          <div className="flex items-center gap-1 text-sm">
            {getTrendIcon()}
            <span className={scoreDiff > 0 ? 'text-success' : scoreDiff < 0 ? 'text-destructive' : 'text-muted-foreground'}>
              {scoreDiff > 0 ? '+' : ''}{scoreDiff}%
            </span>
          </div>
        </div>
      </div>

      {/* Simple visual representation */}
      <div className="space-y-4">
        <div className="flex justify-between items-end h-32 gap-2">
          {trustData.map((point, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className={`w-full rounded-t transition-all duration-500 ${
                  point.score >= 90 ? 'bg-success' : 
                  point.score >= 80 ? 'bg-primary' : 
                  point.score >= 70 ? 'bg-accent' : 'bg-destructive'
                }`}
                style={{ height: `${(point.score / 100) * 100}%` }}
              />
              <div className="text-xs text-muted-foreground mt-2">
                {new Date(point.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </div>
              <div className="text-xs font-medium">{point.score}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 bg-success/5 border border-success/20 rounded-lg">
        <p className="text-sm font-medium text-success mb-1">Trust Building Insights</p>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Consistent follow-through improved trust by 14%</li>
          <li>• Well-prepared meetings show 23% higher satisfaction</li>
          <li>• Cross-timezone respect built stronger partnerships</li>
        </ul>
      </div>
    </Card>
  );
};