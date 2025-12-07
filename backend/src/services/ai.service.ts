import OpenAI from "openai";
import { config } from "../config/app.config";

const openai = new OpenAI({
  apiKey: config.OPENAI_API_KEY,
});

export const enhanceTaskDescription = async (title: string, context?: string): Promise<string> => {
  try {
    const prompt = `You are a project management assistant. Given a task title${
      context ? " and project context" : ""
    }, generate a clear, concise task description (2-4 sentences) that explains what needs to be done and the expected outcome.

Task Title: "${title}"
${context ? `Project Context: "${context}"` : ""}

Generate a professional task description:`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a helpful project management assistant that creates clear, actionable task descriptions.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 200,
    });

    return completion.choices[0]?.message?.content?.trim() || "";
  } catch (error) {
    console.error("Error enhancing task description:", error);
    throw error;
  }
};

export const generateSubtasks = async (
  title: string,
  description?: string
): Promise<string[]> => {
  try {
    const prompt = `Break down this task into 3-5 specific subtasks. Return only the subtask titles, one per line, without numbering or bullet points.

Task: "${title}"
${description ? `Description: "${description}"` : ""}

Subtasks:`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a project management assistant. Break down tasks into clear, actionable subtasks.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 300,
    });

    const content = completion.choices[0]?.message?.content?.trim() || "";
    return content
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .slice(0, 5);
  } catch (error) {
    console.error("Error generating subtasks:", error);
    throw error;
  }
};

export const estimateTaskComplexity = async (
  title: string,
  description?: string
): Promise<{
  priority: "LOW" | "MEDIUM" | "HIGH";
  estimatedHours: number;
  reasoning: string;
}> => {
  try {
    const prompt = `Analyze this task and provide:
1. Priority (LOW, MEDIUM, or HIGH)
2. Estimated hours to complete (1-40)
3. Brief reasoning (1 sentence)

Task: "${title}"
${description ? `Description: "${description}"` : ""}

Respond in JSON format: {"priority": "MEDIUM", "estimatedHours": 8, "reasoning": "..."}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a project management assistant. Analyze task complexity and provide estimates in JSON format.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.5,
      max_tokens: 150,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content?.trim() || "{}";
    return JSON.parse(content);
  } catch (error) {
    console.error("Error estimating task complexity:", error);
    // Return default values on error
    return {
      priority: "MEDIUM",
      estimatedHours: 4,
      reasoning: "Unable to estimate",
    };
  }
};

export const analyzeProjectHealth = async (projectData: {
  name: string;
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  overdueTasks: number;
  highPriorityTasks: number;
  teamSize: number;
}): Promise<{
  healthScore: number;
  status: "CRITICAL" | "AT_RISK" | "HEALTHY" | "EXCELLENT";
  insights: string[];
  recommendations: string[];
}> => {
  try {
    const prompt = `Analyze this project's health and provide insights:

Project: "${projectData.name}"
- Total Tasks: ${projectData.totalTasks}
- Completed: ${projectData.completedTasks}
- In Progress: ${projectData.inProgressTasks}
- Overdue: ${projectData.overdueTasks}
- High Priority: ${projectData.highPriorityTasks}
- Team Size: ${projectData.teamSize}

Provide:
1. Health score (0-100)
2. Status (CRITICAL, AT_RISK, HEALTHY, or EXCELLENT)
3. 3-5 key insights
4. 3-5 actionable recommendations

Respond in JSON format:
{
  "healthScore": 75,
  "status": "HEALTHY",
  "insights": ["insight1", "insight2", ...],
  "recommendations": ["recommendation1", "recommendation2", ...]
}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a project management expert. Analyze project data and provide actionable insights.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.6,
      max_tokens: 500,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content?.trim() || "{}";
    return JSON.parse(content);
  } catch (error) {
    console.error("Error analyzing project health:", error);
    return {
      healthScore: 50,
      status: "HEALTHY",
      insights: ["Unable to analyze project health"],
      recommendations: ["Please try again later"],
    };
  }
};

export const detectProjectRisks = async (projectData: {
  name: string;
  overdueTasks: number;
  unassignedTasks: number;
  blockedTasks: number;
  highPriorityInProgress: number;
  averageTaskAge: number;
}): Promise<{
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  risks: Array<{
    type: string;
    severity: "LOW" | "MEDIUM" | "HIGH";
    description: string;
    mitigation: string;
  }>;
}> => {
  try {
    const prompt = `Identify risks in this project:

Project: "${projectData.name}"
- Overdue Tasks: ${projectData.overdueTasks}
- Unassigned Tasks: ${projectData.unassignedTasks}
- Blocked Tasks: ${projectData.blockedTasks}
- High Priority In Progress: ${projectData.highPriorityInProgress}
- Average Task Age (days): ${projectData.averageTaskAge}

Identify 2-4 risks and suggest mitigations.

Respond in JSON format:
{
  "riskLevel": "MEDIUM",
  "risks": [
    {
      "type": "Schedule Risk",
      "severity": "HIGH",
      "description": "...",
      "mitigation": "..."
    }
  ]
}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a project risk management expert. Identify potential risks and suggest mitigations.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.5,
      max_tokens: 600,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content?.trim() || "{}";
    return JSON.parse(content);
  } catch (error) {
    console.error("Error detecting project risks:", error);
    return {
      riskLevel: "LOW",
      risks: [],
    };
  }
};
