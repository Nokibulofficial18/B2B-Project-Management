import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "../ui/button";
import { WorkspaceChat } from "./workspace-chat";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Badge } from "../ui/badge";
import { useQuery } from "@tanstack/react-query";
import { getUnreadCountQueryFn } from "@/lib/api";

interface ChatToggleProps {
  workspaceId: string;
  currentUserId: string;
}

export function ChatToggle({ workspaceId, currentUserId }: ChatToggleProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Fetch unread count
  const { data: unreadData } = useQuery({
    queryKey: ["unread-count", workspaceId],
    queryFn: () => getUnreadCountQueryFn({ workspaceId }),
    refetchInterval: 5000, // Poll every 5 seconds
    enabled: !isOpen, // Only poll when chat is closed
  });

  const unreadCount = unreadData?.unreadCount || 0;

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative"
          title="Workspace Chat"
        >
          <MessageCircle className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[400px] sm:w-[540px] p-0">
        <div className="flex flex-col h-full">
          <SheetHeader className="p-4 border-b">
            <SheetTitle>Team Chat</SheetTitle>
          </SheetHeader>
          <div className="flex-1 overflow-hidden">
            <WorkspaceChat
              workspaceId={workspaceId}
              currentUserId={currentUserId}
            />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
