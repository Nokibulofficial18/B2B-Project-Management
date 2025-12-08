# 🚀 TeamSync - Advanced MERN B2B Project Management Platform

> A powerful, scalable multi-tenancy project management system built with the MERN stack, featuring AI-powered task assistance, real-time collaboration, and comprehensive team management.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

---

## ✨ Features

### 🔐 Authentication & Authorization
- Google OAuth 2.0 integration
- Email/Password authentication
- Role-based access control (Owner, Admin, Member)
- Secure session management with cookies

### 🏢 Workspace Management
- Multi-workspace support
- Invite system with email notifications
- Member management and permissions
- Workspace analytics dashboard

### 📊 Project & Task Management
- Create and manage multiple projects
- Advanced task management (CRUD operations)
- Task status tracking (TODO, IN PROGRESS, IN REVIEW, DONE, BACKLOG)
- Priority levels (LOW, MEDIUM, HIGH)
- Task assignment and due dates
- Real-time status updates via dropdown

### 🤖 AI-Powered Features
- **AI Task Assistant**
  - Auto-generate task descriptions
  - Smart subtask breakdown
  - Priority estimation
- **AI Project Analyzer**
  - Project health scoring (0-100)
  - Risk detection with severity levels
  - Actionable insights and recommendations

### 💬 Real-Time Collaboration
- Workspace chat with polling
- Message notifications
- Unread message badges
- User presence indicators

### 🎨 User Experience
- Dark/Light/System theme switcher
- Responsive design for all devices
- Advanced filtering and search
- Pagination with customizable page size
- Interactive data tables
- Toast notifications

---

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: Passport.js (Google OAuth)
- **AI Integration**: OpenAI GPT-4

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS + Shadcn UI
- **State Management**: React Query (TanStack Query)
- **Routing**: React Router v6
- **Forms**: React Hook Form + Zod validation

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB Atlas account (or local MongoDB)
- Google Cloud Console project (for OAuth)
- OpenAI API key (for AI features)

### 1. Clone the Repository
```bash
git clone https://github.com/TechWithEmmaYT/Advanced-MERN-B2B-Teams-Project-Management-Saas.git
cd Advanced-MERN-B2B-Teams-Project-Management-Saas
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `backend/.env`:
```env
PORT=8000
NODE_ENV=development

# MongoDB
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/teamsync_db?retryWrites=true&w=majority

# Session
SESSION_SECRET=your-strong-random-secret
SESSION_EXPIRES_IN=1d

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:8000/api/auth/google/callback

# Frontend
FRONTEND_ORIGIN=http://localhost:5173
FRONTEND_GOOGLE_CALLBACK_URL=http://localhost:5173/google/callback

# AI Features
OPENAI_API_KEY=sk-your-openai-api-key
```

Start backend server:
```bash
npm run dev
```
Backend runs on `http://localhost:8000`

### 3. Frontend Setup
```bash
cd client
npm install
```

Create `client/.env`:
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

Start frontend server:
```bash
npm run dev
```
Frontend runs on `http://localhost:5173`

---

## 🎯 Demo Accounts

Test the platform with pre-seeded accounts:

**👨‍💼 Admin Account**
- Email: `admin@teamsync.com`
- Password: `admin123`
- Role: Owner

**👤 User Accounts**
- Email: `john@teamsync.com` | Password: `user123` (Admin)
- Email: `sarah@teamsync.com` | Password: `user123` (Member)
- Email: `mike@teamsync.com` | Password: `user123` (Admin)

---

## 📁 Project Structure

```
Advanced-MERN-B2B-Teams-Project-Management-Saas/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── controllers/     # Route controllers
│   │   ├── middlewares/     # Custom middlewares
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic (including AI)
│   │   ├── utils/           # Helper functions
│   │   ├── validation/      # Request validation
│   │   └── index.ts         # Entry point
│   ├── package.json
│   └── tsconfig.json
│
├── client/
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── ai/         # AI feature components
│   │   │   ├── chat/       # Chat components
│   │   │   ├── ui/         # Shadcn UI components
│   │   │   └── workspace/  # Workspace components
│   │   ├── context/        # React context providers
│   │   ├── hooks/          # Custom hooks
│   │   ├── lib/            # Utilities and API client
│   │   ├── page/           # Page components
│   │   ├── routes/         # Route definitions
│   │   └── types/          # TypeScript types
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

---

## 🔑 Key API Endpoints

### Authentication
- `POST /api/auth/login` - Email/password login
- `GET /api/auth/google` - Google OAuth login
- `POST /api/auth/logout` - Logout

### Workspaces
- `GET /api/workspace` - List workspaces
- `POST /api/workspace` - Create workspace
- `PUT /api/workspace/:id` - Update workspace
- `DELETE /api/workspace/:id` - Delete workspace

### Projects
- `GET /api/project/workspace/:workspaceId` - List projects
- `POST /api/project` - Create project
- `PUT /api/project/:id` - Update project

### Tasks
- `GET /api/task` - List tasks (with filters)
- `POST /api/task` - Create task
- `PUT /api/task/:id/project/:projectId/workspace/:workspaceId/update` - Update task

### AI Features
- `POST /api/ai/enhance-task` - Generate task description
- `POST /api/ai/generate-subtasks` - Generate subtasks
- `POST /api/ai/estimate-task` - Estimate priority
- `GET /api/ai/analyze-project/:id` - Project health analysis
- `GET /api/ai/detect-risks/:id` - Risk detection

### Messages
- `GET /api/message/workspace/:workspaceId` - Get messages
- `POST /api/message` - Send message
- `DELETE /api/message/:messageId` - Delete message

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 👨‍💻 Author

**Nokibul Hasan Mojumder Tasir**
- GitHub: [@Nokibulofficial18](https://github.com/Nokibulofficial18)



---

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- Shadcn UI for beautiful components
- MongoDB Atlas for database hosting
- All contributors and supporters

---

**⭐ If you find this project helpful, please give it a star!**
