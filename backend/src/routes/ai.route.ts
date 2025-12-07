import { Router } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.middleware";
import {
  enhanceTask,
  createSubtasks,
  estimateTask,
  analyzeProject,
  detectRisks,
} from "../controllers/ai.controller";

const aiRoutes = Router();

// AI Task Assistant Routes
aiRoutes.post("/enhance-task", asyncHandler(enhanceTask));
aiRoutes.post("/generate-subtasks", asyncHandler(createSubtasks));
aiRoutes.post("/estimate-task", asyncHandler(estimateTask));

// AI Project Analyzer Routes
aiRoutes.get("/analyze-project/:projectId", asyncHandler(analyzeProject));
aiRoutes.get("/detect-risks/:projectId", asyncHandler(detectRisks));

export default aiRoutes;
