import { Request, Response } from "express";
import { HTTPSTATUS } from "../config/http.config";
import {
  sendMessageService,
  getWorkspaceMessagesService,
  markMessagesAsReadService,
  deleteMessageService,
  getUnreadCountService,
} from "../services/message.service";

export const sendMessage = async (req: Request, res: Response) => {
  const { workspaceId } = req.params;
  const { content } = req.body;
  const userId = req.user!._id.toString();

  const result = await sendMessageService({
    workspaceId,
    userId,
    content,
  });

  return res.status(HTTPSTATUS.CREATED).json(result);
};

export const getWorkspaceMessages = async (req: Request, res: Response) => {
  const { workspaceId } = req.params;
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 50;

  const result = await getWorkspaceMessagesService({
    workspaceId,
    page,
    limit,
  });

  return res.status(HTTPSTATUS.OK).json(result);
};

export const markMessagesAsRead = async (req: Request, res: Response) => {
  const { workspaceId } = req.params;
  const userId = req.user!._id.toString();

  const result = await markMessagesAsReadService({
    workspaceId,
    userId,
  });

  return res.status(HTTPSTATUS.OK).json(result);
};

export const deleteMessage = async (req: Request, res: Response) => {
  const { messageId } = req.params;
  const userId = req.user!._id.toString();

  const result = await deleteMessageService({
    messageId,
    userId,
  });

  return res.status(HTTPSTATUS.OK).json(result);
};

export const getUnreadCount = async (req: Request, res: Response) => {
  const { workspaceId } = req.params;
  const userId = req.user!._id.toString();

  const result = await getUnreadCountService({
    workspaceId,
    userId,
  });

  return res.status(HTTPSTATUS.OK).json(result);
};
