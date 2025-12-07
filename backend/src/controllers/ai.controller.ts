import { Request, Response } from "express";
import { HTTPSTATUS } from "../config/http.config";
import {
  enhanceTaskDescription,
  generateSubtasks,
  estimateTaskComplexity,
  analyzeProjectHealth,
  detectProjectRisks,
} from "../services/ai.service";
import TaskModel from "../models/task.model";
import ProjectModel from "../models/project.model";
import MemberModel from "../models/member.model";
import { BadRequestException } from "../utils/appError";
import { ErrorCodeEnum } from "../enums/error-code.enum";

// AI Task Assistant Endpoints
export const enhanceTask = async (req: Request, res: Response) => {
  const { title, context } = req.body;

  if (!title) {
    throw new BadRequestException(
      "Task title is required",
      ErrorCodeEnum.VALIDATION_ERROR
    );
  }

  const description = await enhanceTaskDescription(title, context);

  return res.status(HTTPSTATUS.OK).json({
    description,
  });
};

export const createSubtasks = async (req: Request, res: Response) => {
  const { title, description } = req.body;

  if (!title) {
    throw new BadRequestException(
      "Task title is required",
      ErrorCodeEnum.VALIDATION_ERROR
    );
  }

  const subtasks = await generateSubtasks(title, description);

  return res.status(HTTPSTATUS.OK).json({
    subtasks,
  });
};

export const estimateTask = async (req: Request, res: Response) => {
  const { title, description } = req.body;

  if (!title) {
    throw new BadRequestException(
      "Task title is required",
      ErrorCodeEnum.VALIDATION_ERROR
    );
  }

  const estimation = await estimateTaskComplexity(title, description);

  return res.status(HTTPSTATUS.OK).json(estimation);
};

// AI Project Analyzer Endpoints
export const analyzeProject = async (req: Request, res: Response) => {
  const { projectId } = req.params;

  const project = await ProjectModel.findById(projectId);
  if (!project) {
    throw new BadRequestException(
      "Project not found",
      ErrorCodeEnum.RESOURCE_NOT_FOUND
    );
  }

  // Get project statistics
  const totalTasks = await TaskModel.countDocuments({ project: projectId });
  const completedTasks = await TaskModel.countDocuments({
    project: projectId,
    status: "DONE",
  });
  const inProgressTasks = await TaskModel.countDocuments({
    project: projectId,
    status: "IN_PROGRESS",
  });

  const now = new Date();
  const overdueTasks = await TaskModel.countDocuments({
    project: projectId,
    dueDate: { $lt: now },
    status: { $ne: "DONE" },
  });

  const highPriorityTasks = await TaskModel.countDocuments({
    project: projectId,
    priority: "HIGH",
    status: { $ne: "DONE" },
  });

  const teamSize = await MemberModel.countDocuments({
    workspaceId: project.workspace,
  });

  const analysis = await analyzeProjectHealth({
    name: project.name,
    totalTasks,
    completedTasks,
    inProgressTasks,
    overdueTasks,
    highPriorityTasks,
    teamSize,
  });

  return res.status(HTTPSTATUS.OK).json({
    project: {
      _id: project._id,
      name: project.name,
      emoji: project.emoji,
    },
    statistics: {
      totalTasks,
      completedTasks,
      inProgressTasks,
      overdueTasks,
      highPriorityTasks,
      teamSize,
      completionRate: totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0,
    },
    analysis,
  });
};

export const detectRisks = async (req: Request, res: Response) => {
  const { projectId } = req.params;

  const project = await ProjectModel.findById(projectId);
  if (!project) {
    throw new BadRequestException(
      "Project not found",
      ErrorCodeEnum.RESOURCE_NOT_FOUND
    );
  }

  const now = new Date();
  
  const overdueTasks = await TaskModel.countDocuments({
    project: projectId,
    dueDate: { $lt: now },
    status: { $ne: "DONE" },
  });

  const unassignedTasks = await TaskModel.countDocuments({
    project: projectId,
    assignedTo: null,
    status: { $ne: "DONE" },
  });

  const blockedTasks = await TaskModel.countDocuments({
    project: projectId,
    status: "BACKLOG",
  });

  const highPriorityInProgress = await TaskModel.countDocuments({
    project: projectId,
    priority: "HIGH",
    status: "IN_PROGRESS",
  });

  // Calculate average task age
  const tasks = await TaskModel.find({
    project: projectId,
    status: { $ne: "DONE" },
  }).select("createdAt");

  const averageTaskAge =
    tasks.length > 0
      ? tasks.reduce((sum, task) => {
          const age = (now.getTime() - new Date(task.createdAt).getTime()) / (1000 * 60 * 60 * 24);
          return sum + age;
        }, 0) / tasks.length
      : 0;

  const riskAnalysis = await detectProjectRisks({
    name: project.name,
    overdueTasks,
    unassignedTasks,
    blockedTasks,
    highPriorityInProgress,
    averageTaskAge: Math.round(averageTaskAge),
  });

  return res.status(HTTPSTATUS.OK).json({
    project: {
      _id: project._id,
      name: project.name,
      emoji: project.emoji,
    },
    riskAnalysis,
  });
};
