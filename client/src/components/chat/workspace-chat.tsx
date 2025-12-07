import { useState, useEffect, useRef } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  sendMessageMutationFn,
  getWorkspaceMessagesQueryFn,
  markMessagesAsReadMutationFn,
  deleteMessageMutationFn,
} from "@/lib/api";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { ScrollArea } from "../ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Send, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

interface Message {
  _id: string;
  content: string;
  sender: {
    _id: string;
    name: string;
    email: string;
    profilePicture?: string;
  };
  createdAt: string;
}

interface ChatProps {
  workspaceId: string;
  currentUserId: string;
}

export function WorkspaceChat({ workspaceId, currentUserId }: ChatProps) {
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Fetch messages
  const { data: messagesData, refetch } = useQuery({
    queryKey: ["workspace-messages", workspaceId],
    queryFn: () => getWorkspaceMessagesQueryFn({ workspaceId }),
    refetchInterval: 3000, // Poll every 3 seconds for new messages
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: sendMessageMutationFn,
    onSuccess: () => {
      setMessage("");
      queryClient.invalidateQueries({
        queryKey: ["workspace-messages", workspaceId],
      });
      scrollToBottom();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message",
        variant: "destructive",
      });
    },
  });

  // Mark as read mutation
  const markAsReadMutation = useMutation({
    mutationFn: markMessagesAsReadMutationFn,
  });

  // Delete message mutation
  const deleteMessageMutation = useMutation({
    mutationFn: deleteMessageMutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["workspace-messages", workspaceId],
      });
      toast({
        title: "Success",
        description: "Message deleted",
      });
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
    // Mark messages as read when component mounts or messages change
    if (messagesData?.messages?.length > 0) {
      markAsReadMutation.mutate({ workspaceId });
    }
  }, [messagesData]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      sendMessageMutation.mutate({ workspaceId, content: message });
    }
  };

  const handleDeleteMessage = (messageId: string) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      deleteMessageMutation.mutate({ messageId });
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex flex-col h-full border rounded-lg">
      {/* Chat Header */}
      <div className="p-4 border-b bg-muted/50">
        <h3 className="font-semibold">Workspace Chat</h3>
        <p className="text-sm text-muted-foreground">
          {messagesData?.messages?.length || 0} messages
        </p>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messagesData?.messages?.map((msg: Message) => {
            const isCurrentUser = msg.sender._id === currentUserId;
            return (
              <div
                key={msg._id}
                className={`flex gap-3 ${
                  isCurrentUser ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src={msg.sender.profilePicture} />
                  <AvatarFallback>{getInitials(msg.sender.name)}</AvatarFallback>
                </Avatar>
                <div
                  className={`flex flex-col ${
                    isCurrentUser ? "items-end" : "items-start"
                  } max-w-[70%]`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium">
                      {isCurrentUser ? "You" : msg.sender.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(msg.createdAt), "HH:mm")}
                    </span>
                  </div>
                  <div className="group relative">
                    <div
                      className={`rounded-lg px-4 py-2 ${
                        isCurrentUser
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap break-words">
                        {msg.content}
                      </p>
                    </div>
                    {isCurrentUser && (
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6"
                        onClick={() => handleDeleteMessage(msg._id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="p-4 border-t">
        <div className="flex gap-2">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1"
            maxLength={2000}
          />
          <Button
            type="submit"
            size="icon"
            disabled={!message.trim() || sendMessageMutation.isPending}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
