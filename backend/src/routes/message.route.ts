import { Router } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.middleware";
import {
  sendMessage,
  getWorkspaceMessages,
  markMessagesAsRead,
  deleteMessage,
  getUnreadCount,
} from "../controllers/message.controller";

const messageRoutes = Router();

// Send a message to workspace
messageRoutes.post(
  "/:workspaceId",
  asyncHandler(sendMessage)
);

// Get all messages in a workspace
messageRoutes.get(
  "/:workspaceId",
  asyncHandler(getWorkspaceMessages)
);

// Mark messages as read
messageRoutes.patch(
  "/:workspaceId/read",
  asyncHandler(markMessagesAsRead)
);

// Get unread message count
messageRoutes.get(
  "/:workspaceId/unread-count",
  asyncHandler(getUnreadCount)
);

// Delete a message
messageRoutes.delete(
  "/message/:messageId",
  asyncHandler(deleteMessage)
);

export default messageRoutes;
