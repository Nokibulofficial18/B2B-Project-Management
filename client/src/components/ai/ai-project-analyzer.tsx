import { useQuery } from "@tanstack/react-query";
import {
  analyzeProjectQueryFn,
  detectRisksQueryFn,
} from "@/lib/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  AlertTriangle,
  TrendingUp,
  Loader2,
  Sparkles,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

interface Risk {
  type: string;
  description: string;
  severity: string;
  mitigation?: string;
}

interface AIProjectAnalyzerProps {
  projectId: string;
}

export function AIProjectAnalyzer({ projectId }: AIProjectAnalyzerProps) {
  // Analyze project health
  const {
    data: analysis,
    isLoading: isAnalyzing,
    refetch: refetchAnalysis,
  } = useQuery({
    queryKey: ["ai-project-analysis", projectId],
    queryFn: () => analyzeProjectQueryFn({ projectId }),
    enabled: !!projectId,
  });

  // Detect project risks
  const {
    data: risks,
    isLoading: isDetectingRisks,
    refetch: refetchRisks,
  } = useQuery({
    queryKey: ["ai-project-risks", projectId],
    queryFn: () => detectRisksQueryFn({ projectId }),
    enabled: !!projectId,
  });

  const handleRefresh = () => {
    refetchAnalysis();
    refetchRisks();
    toast({
      title: "Refreshing",
      description: "AI is re-analyzing your project...",
    });
  };

  const getRiskColor = (severity: string) => {
    switch (severity) {
      case "CRITICAL":
        return "destructive";
      case "HIGH":
        return "destructive";
      case "MEDIUM":
        return "default";
      case "LOW":
        return "secondary";
      default:
        return "secondary";
    }
  };

  const getHealthColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-blue-500";
    if (score >= 40) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-purple-500" />
          <h2 className="text-xl font-semibold">AI Project Insights</h2>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={isAnalyzing || isDetectingRisks}
        >
          {isAnalyzing || isDetectingRisks ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          Refresh Analysis
        </Button>
      </div>

      {/* Project Health Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Project Health Score
          </CardTitle>
          <CardDescription>
            AI-powered assessment of project status
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isAnalyzing ? (
            <div className="space-y-3">
              <Skeleton className="h-16 w-16 rounded-full mx-auto" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : analysis && analysis.analysis ? (
            <div className="space-y-4">
              <div className="flex items-center justify-center">
                <div className="relative">
                  <div
                    className={`text-5xl font-bold ${getHealthColor(
                      analysis.analysis.healthScore
                    )}`}
                  >
                    {analysis.analysis.healthScore}
                  </div>
                  <span className="text-sm text-muted-foreground">/100</span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                <div
                  className={`h-2 rounded-full ${getHealthColor(analysis.analysis.healthScore).replace('text-', 'bg-')}`}
                  style={{ width: `${analysis.analysis.healthScore}%` }}
                />
              </div>
              <div className="space-y-2">
                {analysis.analysis.insights && analysis.analysis.insights.length > 0 && analysis.analysis.insights.map((insight: string, index: number) => (
                  <p
                    key={index}
                    className="text-sm text-muted-foreground flex items-start gap-2"
                  >
                    <span className="text-purple-500 mt-0.5">•</span>
                    <span>{insight}</span>
                  </p>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">
              No analysis data available
            </p>
          )}
        </CardContent>
      </Card>

      {/* Risk Detection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-500" />
            Risk Detection
          </CardTitle>
          <CardDescription>Potential issues identified by AI</CardDescription>
        </CardHeader>
        <CardContent>
          {isDetectingRisks ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))}
            </div>
          ) : risks && risks.riskAnalysis && risks.riskAnalysis.risks && risks.riskAnalysis.risks.length > 0 ? (
            <div className="space-y-3">
              {risks.riskAnalysis.risks.map((risk: Risk, index: number) => (
                <div
                  key={index}
                  className="p-3 rounded-lg border bg-card space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-medium text-sm">{risk.type}</h4>
                    <Badge variant={getRiskColor(risk.severity)}>
                      {risk.severity}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {risk.description}
                  </p>
                  {risk.mitigation && (
                    <div className="mt-2 p-2 bg-muted rounded-md">
                      <p className="text-xs font-medium mb-1">
                        Suggested Mitigation:
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {risk.mitigation}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">
              No risks detected
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
