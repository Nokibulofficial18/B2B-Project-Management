# AI Features Implementation Guide

## Overview
This project now includes AI-powered features for task management and project analysis using OpenAI's GPT-4 API.

## Prerequisites

### 1. OpenAI API Key
You need an OpenAI API key to use these features:

1. Go to [https://platform.openai.com](https://platform.openai.com)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (starts with `sk-...`)

### 2. Update Environment Variables
Add your OpenAI API key to the backend `.env` file:

```env
# backend/.env
OPENAI_API_KEY=sk-your-actual-api-key-here
```

**IMPORTANT**: Replace `your-openai-api-key-here` with your actual OpenAI API key!

## AI Features

### 1. AI Task Assistant (Task Creation Form)

Located in: **Create Task Form**

#### Features:
- **✨ AI Enhance**: Generates a detailed task description and estimates priority based on the task title
- **🪄 Generate Subtasks**: Breaks down the task into actionable subtasks (3-5 items)

#### How to Use:
1. Enter a task title (e.g., "Website Redesign")
2. Click "AI Enhance" to auto-generate description and priority
3. Click "Generate Subtasks" to get AI-suggested subtasks
4. Copy subtasks to clipboard if needed

#### Technical Details:
- Component: `client/src/components/ai/ai-task-enhancer.tsx`
- Subtasks: `client/src/components/ai/ai-subtask-generator.tsx`
- API Endpoints:
  - `POST /api/ai/enhance-task` - Generates task description
  - `POST /api/ai/generate-subtasks` - Creates subtask list
  - `POST /api/ai/estimate-task` - Estimates priority and hours

### 2. AI Project Analyzer (Project Details Page)

Located in: **Project Details → AI Insights Tab**

#### Features:
- **🎯 Project Health Score**: 0-100 score with insights
- **⚠️ Risk Detection**: Identifies potential project risks with severity levels
- **📋 Sprint Planning**: AI-optimized sprint suggestions

#### How to Use:
1. Navigate to any project
2. Click the "AI Insights" tab
3. View health score and insights
4. Review detected risks with mitigation strategies
5. Click "Generate Sprint Suggestions" for optimized sprints

#### Health Score Ranges:
- 🟢 80-100: Excellent health
- 🔵 60-79: Good health
- 🟡 40-59: Needs attention
- 🔴 0-39: Critical issues

#### Risk Severity Levels:
- 🔴 **CRITICAL**: Immediate action required
- 🟠 **HIGH**: Address soon
- 🟡 **MEDIUM**: Monitor closely
- 🟢 **LOW**: Minor concern

#### Technical Details:
- Component: `client/src/components/ai/ai-project-analyzer.tsx`
- API Endpoints:
  - `GET /api/ai/analyze-project/:id` - Project health analysis
  - `GET /api/ai/detect-risks/:id` - Risk detection
  - `POST /api/ai/suggest-sprint` - Sprint planning

## Backend Architecture

### Service Layer: `backend/src/services/ai.service.ts`
Core AI logic using OpenAI GPT-4:

```typescript
- enhanceTaskDescription() - 300 token limit, 2-4 sentences
- generateSubtasks() - JSON array output, 3-5 items
- estimateTaskComplexity() - Returns priority, hours, complexity
- analyzeProjectHealth() - Health score 0-100 with insights
- detectProjectRisks() - Risk array with severity levels
- suggestSprints() - Optimized sprint planning
```

### Controller Layer: `backend/src/controllers/ai.controller.ts`
HTTP request handlers for all AI endpoints.

### Routes: `backend/src/routes/ai.route.ts`
All routes mounted under `/api/ai`.

## API Usage Examples

### Enhance Task Description
```bash
POST http://localhost:8000/api/ai/enhance-task
Content-Type: application/json

{
  "title": "Website Redesign",
  "context": "project-id-here"
}

Response:
{
  "description": "Complete overhaul of the website UI/UX including modern design patterns..."
}
```

### Analyze Project Health
```bash
GET http://localhost:8000/api/ai/analyze-project/project-id-here

Response:
{
  "healthScore": 75,
  "insights": [
    "Good task distribution across team members",
    "Some high-priority tasks overdue"
  ]
}
```

## Cost Considerations

OpenAI API usage is billed based on tokens:
- Task enhancement: ~300 tokens per request
- Subtask generation: ~500 tokens per request
- Project analysis: ~800 tokens per request

Monitor your usage at [https://platform.openai.com/usage](https://platform.openai.com/usage)

## Troubleshooting

### "OpenAI API key not configured"
- Verify `OPENAI_API_KEY` is set in `backend/.env`
- Restart the backend server after adding the key

### "Failed to generate description"
- Check your API key is valid
- Ensure you have credits in your OpenAI account
- Check backend console for detailed error messages

### AI Features Not Appearing
- Verify frontend is running on port 5173
- Check browser console for errors
- Ensure backend is running on port 8000

## Testing the Features

1. **Start Backend**:
   ```bash
   cd backend
   npm run dev
   ```

2. **Start Frontend**:
   ```bash
   cd client
   npm run dev
   ```

3. **Test Task Assistant**:
   - Navigate to any workspace
   - Click "Create Task"
   - Enter title: "Build User Authentication System"
   - Click "AI Enhance"
   - Verify description and priority are generated

4. **Test Project Analyzer**:
   - Navigate to any project
   - Click "AI Insights" tab
   - Wait for health score to load
   - Review insights and risks

## Future Enhancements

Potential additions:
- AI-powered code review suggestions
- Automated stand-up meeting summaries
- Predictive delivery date estimation
- Team productivity analysis
- Natural language task creation

## Security Notes

- Never commit your `.env` file with the actual API key
- The `.env` file is already in `.gitignore`
- Keep your OpenAI API key secure
- Consider rate limiting for production use

## Support

For issues:
1. Check backend console logs
2. Check browser console
3. Verify OpenAI API key is valid
4. Check network requests in DevTools

---

**Created**: January 2025  
**OpenAI Model**: GPT-4  
**Integration**: Complete ✅
