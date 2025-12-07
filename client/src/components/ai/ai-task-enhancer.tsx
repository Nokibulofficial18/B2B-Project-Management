import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { enhanceTaskMutationFn, estimateTaskMutationFn } from "@/lib/api";
import { toast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface AITaskEnhancerProps {
  title: string;
  context?: string;
  onDescriptionGenerated: (description: string) => void;
  onEstimationGenerated?: (data: {
    priority: string;
    estimatedHours: number;
  }) => void;
}

export function AITaskEnhancer({
  title,
  context,
  onDescriptionGenerated,
  onEstimationGenerated,
}: AITaskEnhancerProps) {
  const [isEnhancing, setIsEnhancing] = useState(false);

  const enhanceMutation = useMutation({
    mutationFn: enhanceTaskMutationFn,
    onSuccess: (data) => {
      onDescriptionGenerated(data.description);
      toast({
        title: "✨ AI Enhanced",
        description: "Task description generated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate description. Check your API key.",
        variant: "destructive",
      });
    },
  });

  const estimateMutation = useMutation({
    mutationFn: estimateTaskMutationFn,
    onSuccess: (data) => {
      if (onEstimationGenerated) {
        onEstimationGenerated({
          priority: data.priority,
          estimatedHours: data.estimatedHours,
        });
      }
      toast({
        title: "🎯 Estimated",
        description: `Priority: ${data.priority}, Est: ${data.estimatedHours}h`,
      });
    },
  });

  const handleEnhance = async () => {
    if (!title.trim()) {
      toast({
        title: "Missing Title",
        description: "Please enter a task title first",
        variant: "destructive",
      });
      return;
    }

    setIsEnhancing(true);

    // Run both enhancements in parallel
    try {
      await Promise.all([
        enhanceMutation.mutateAsync({ title, context }),
        estimateMutation.mutateAsync({ title }),
      ]);
    } catch {
      // Errors are handled by individual mutations
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleEnhance}
            disabled={isEnhancing || !title.trim()}
            className="gap-2"
          >
            {isEnhancing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            AI Enhance
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Generate description and estimate priority using AI</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
