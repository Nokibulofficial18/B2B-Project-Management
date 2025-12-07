import MessageModel from "../models/message.model";
import { BadRequestException, NotFoundException } from "../utils/appError";
import { ErrorCodeEnum } from "../enums/error-code.enum";
import mongoose from "mongoose";

export const sendMessageService = async (data: {
  workspaceId: string;
  userId: string;
  content: string;
}) => {
  const { workspaceId, userId, content } = data;

  if (!content || content.trim().length === 0) {
    throw new BadRequestException(
      "Message content cannot be empty",
      ErrorCodeEnum.VALIDATION_ERROR
    );
  }

  const message = await MessageModel.create({
    workspace: workspaceId,
    sender: userId,
    content: content.trim(),
  });

  const populatedMessage = await MessageModel.findById(message._id)
    .populate("sender", "name email profilePicture")
    .lean();

  return {
    message: populatedMessage,
  };
};

export const getWorkspaceMessagesService = async (data: {
  workspaceId: string;
  page?: number;
  limit?: number;
}) => {
  const { workspaceId, page = 1, limit = 50 } = data;

  const skip = (page - 1) * limit;

  const messages = await MessageModel.find({ workspace: workspaceId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate("sender", "name email profilePicture")
    .lean();

  const totalMessages = await MessageModel.countDocuments({
    workspace: workspaceId,
  });

  return {
    messages: messages.reverse(), // Reverse to show oldest first
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalMessages / limit),
      totalMessages,
      hasMore: page * limit < totalMessages,
    },
  };
};

export const markMessagesAsReadService = async (data: {
  workspaceId: string;
  userId: string;
}) => {
  const { workspaceId, userId } = data;

  await MessageModel.updateMany(
    {
      workspace: workspaceId,
      sender: { $ne: userId },
      readBy: { $ne: userId },
    },
    {
      $addToSet: { readBy: userId },
      $set: { isRead: true },
    }
  );

  return {
    success: true,
  };
};

export const deleteMessageService = async (data: {
  messageId: string;
  userId: string;
}) => {
  const { messageId, userId } = data;

  const message = await MessageModel.findById(messageId);

  if (!message) {
    throw new NotFoundException(
      "Message not found",
      ErrorCodeEnum.RESOURCE_NOT_FOUND
    );
  }

  // Only allow sender to delete their own message
  if (message.sender.toString() !== userId) {
    throw new BadRequestException(
      "You can only delete your own messages",
      ErrorCodeEnum.ACCESS_UNAUTHORIZED
    );
  }

  await MessageModel.findByIdAndDelete(messageId);

  return {
    success: true,
  };
};

export const getUnreadCountService = async (data: {
  workspaceId: string;
  userId: string;
}) => {
  const { workspaceId, userId } = data;

  const unreadCount = await MessageModel.countDocuments({
    workspace: workspaceId,
    sender: { $ne: userId },
    readBy: { $ne: userId },
  });

  return {
    unreadCount,
  };
};
