import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Wand2, Loader2, X } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { generateSubtasksMutationFn } from "@/lib/api";
import { toast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AISubtaskGeneratorProps {
  taskTitle: string;
  taskDescription?: string;
}

export function AISubtaskGenerator({
  taskTitle,
  taskDescription,
}: AISubtaskGeneratorProps) {
  const [subtasks, setSubtasks] = useState<string[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  const generateMutation = useMutation({
    mutationFn: generateSubtasksMutationFn,
    onSuccess: (data) => {
      setSubtasks(data.subtasks);
      setIsVisible(true);
      toast({
        title: "🪄 Subtasks Generated",
        description: `Created ${data.subtasks.length} suggested subtasks`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate subtasks. Check your API key.",
        variant: "destructive",
      });
    },
  });

  const handleGenerate = () => {
    if (!taskTitle.trim()) {
      toast({
        title: "Missing Title",
        description: "Please enter a task title first",
        variant: "destructive",
      });
      return;
    }

    generateMutation.mutate({
      title: taskTitle,
      description: taskDescription,
    });
  };

  const handleCopyToClipboard = () => {
    const text = subtasks.map((s, i) => `${i + 1}. ${s}`).join("\n");
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: "Subtasks copied to clipboard",
    });
  };

  return (
    <div className="space-y-3">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleGenerate}
        disabled={generateMutation.isPending || !taskTitle.trim()}
        className="gap-2"
      >
        {generateMutation.isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Wand2 className="h-4 w-4" />
        )}
        Generate Subtasks
      </Button>

      {isVisible && subtasks.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-sm font-medium">
                  AI Suggested Subtasks
                </CardTitle>
                <CardDescription className="text-xs">
                  Review and use these as a starting point
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => setIsVisible(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <ul className="space-y-2">
              {subtasks.map((subtask, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm rounded-md bg-muted p-2"
                >
                  <Badge variant="secondary" className="mt-0.5">
                    {index + 1}
                  </Badge>
                  <span className="flex-1">{subtask}</span>
                </li>
              ))}
            </ul>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleCopyToClipboard}
              className="w-full"
            >
              Copy to Clipboard
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
