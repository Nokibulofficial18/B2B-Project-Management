import "dotenv/config";
import mongoose from "mongoose";
import connectDatabase from "../config/database.config";
import UserModel from "../models/user.model";
import AccountModel from "../models/account.model";
import WorkspaceModel from "../models/workspace.model";
import MemberModel from "../models/member.model";
import ProjectModel from "../models/project.model";
import TaskModel from "../models/task.model";
import RoleModel from "../models/roles-permission.model";
import { ProviderEnum } from "../enums/account-provider.enum";
import { TaskStatusEnum, TaskPriorityEnum } from "../enums/task.enum";
import { Roles } from "../enums/role.enum";

const seedDummyData = async () => {
  console.log("🌱 Starting dummy data seeding...");

  try {
    await connectDatabase();

    const session = await mongoose.startSession();
    session.startTransaction();

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log("🗑️  Clearing existing data...");
    await TaskModel.deleteMany({}, { session });
    await ProjectModel.deleteMany({}, { session });
    await MemberModel.deleteMany({}, { session });
    await WorkspaceModel.deleteMany({}, { session });
    await AccountModel.deleteMany({}, { session });
    await UserModel.deleteMany({}, { session });

    // Get roles
    const ownerRole = await RoleModel.findOne({ name: Roles.OWNER }).session(session);
    const adminRole = await RoleModel.findOne({ name: Roles.ADMIN }).session(session);
    const memberRole = await RoleModel.findOne({ name: Roles.MEMBER }).session(session);

    if (!ownerRole || !adminRole || !memberRole) {
      throw new Error("Roles not found. Please run role seeder first.");
    }

    // Create Users
    console.log("👥 Creating users...");
    
    // Owner/Admin User
    const adminUser = new UserModel({
      name: "Admin User",
      email: "admin@teamsync.com",
      password: "admin123", // Will be hashed by the model
      profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
      isActive: true,
      lastLogin: new Date(),
    });
    await adminUser.save({ session });

    const adminAccount = new AccountModel({
      userId: adminUser._id,
      provider: ProviderEnum.EMAIL,
      providerId: adminUser.email,
    });
    await adminAccount.save({ session });

    // Regular User 1
    const user1 = new UserModel({
      name: "John Doe",
      email: "john@teamsync.com",
      password: "user123",
      profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=john",
      isActive: true,
      lastLogin: new Date(),
    });
    await user1.save({ session });

    const user1Account = new AccountModel({
      userId: user1._id,
      provider: ProviderEnum.EMAIL,
      providerId: user1.email,
    });
    await user1Account.save({ session });

    // Regular User 2
    const user2 = new UserModel({
      name: "Sarah Smith",
      email: "sarah@teamsync.com",
      password: "user123",
      profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
      isActive: true,
      lastLogin: new Date(),
    });
    await user2.save({ session });

    const user2Account = new AccountModel({
      userId: user2._id,
      provider: ProviderEnum.EMAIL,
      providerId: user2.email,
    });
    await user2Account.save({ session });

    // Regular User 3
    const user3 = new UserModel({
      name: "Mike Johnson",
      email: "mike@teamsync.com",
      password: "user123",
      profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike",
      isActive: true,
      lastLogin: new Date(),
    });
    await user3.save({ session });

    const user3Account = new AccountModel({
      userId: user3._id,
      provider: ProviderEnum.EMAIL,
      providerId: user3.email,
    });
    await user3Account.save({ session });

    console.log("✅ Users created successfully");

    // Create Workspaces
    console.log("🏢 Creating workspaces...");

    const workspace1 = new WorkspaceModel({
      name: "Development Team",
      description: "Main development workspace for product team",
      owner: adminUser._id,
    });
    await workspace1.save({ session });

    const workspace2 = new WorkspaceModel({
      name: "Marketing Squad",
      description: "Marketing and content creation workspace",
      owner: adminUser._id,
    });
    await workspace2.save({ session });

    // Set current workspace for users
    adminUser.currentWorkspace = workspace1._id;
    await adminUser.save({ session });

    user1.currentWorkspace = workspace1._id;
    await user1.save({ session });

    user2.currentWorkspace = workspace1._id;
    await user2.save({ session });

    user3.currentWorkspace = workspace2._id;
    await user3.save({ session });

    console.log("✅ Workspaces created successfully");

    // Create Members
    console.log("👨‍💼 Adding members to workspaces...");

    // Workspace 1 Members
    const member1 = new MemberModel({
      userId: adminUser._id,
      workspaceId: workspace1._id,
      role: ownerRole._id,
    });
    await member1.save({ session });

    const member2 = new MemberModel({
      userId: user1._id,
      workspaceId: workspace1._id,
      role: adminRole._id,
    });
    await member2.save({ session });

    const member3 = new MemberModel({
      userId: user2._id,
      workspaceId: workspace1._id,
      role: memberRole._id,
    });
    await member3.save({ session });

    // Workspace 2 Members
    const member4 = new MemberModel({
      userId: adminUser._id,
      workspaceId: workspace2._id,
      role: ownerRole._id,
    });
    await member4.save({ session });

    const member5 = new MemberModel({
      userId: user3._id,
      workspaceId: workspace2._id,
      role: adminRole._id,
    });
    await member5.save({ session });

    console.log("✅ Members added successfully");

    // Create Projects
    console.log("📊 Creating projects...");

    const project1 = new ProjectModel({
      name: "Website Redesign",
      description: "Complete redesign of the company website with modern UI/UX",
      emoji: "🎨",
      workspace: workspace1._id,
      createdBy: adminUser._id,
    });
    await project1.save({ session });

    const project2 = new ProjectModel({
      name: "Mobile App Development",
      description: "Build native mobile applications for iOS and Android",
      emoji: "📱",
      workspace: workspace1._id,
      createdBy: adminUser._id,
    });
    await project2.save({ session });

    const project3 = new ProjectModel({
      name: "API Integration",
      description: "Integrate third-party APIs for enhanced functionality",
      emoji: "🔌",
      workspace: workspace1._id,
      createdBy: user1._id,
    });
    await project3.save({ session });

    const project4 = new ProjectModel({
      name: "Content Strategy",
      description: "Develop content strategy and marketing materials",
      emoji: "📝",
      workspace: workspace2._id,
      createdBy: adminUser._id,
    });
    await project4.save({ session });

    console.log("✅ Projects created successfully");

    // Create Tasks
    console.log("✅ Creating tasks...");

    // Project 1 Tasks (Website Redesign)
    const tasks1 = [
      {
        title: "Create wireframes for homepage",
        description: "Design initial wireframes and mockups for the new homepage layout",
        status: TaskStatusEnum.DONE,
        priority: TaskPriorityEnum.HIGH,
        assignedTo: user1._id,
        dueDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
      },
      {
        title: "Develop responsive navigation menu",
        description: "Implement a mobile-friendly navigation system with dropdown menus",
        status: TaskStatusEnum.IN_PROGRESS,
        priority: TaskPriorityEnum.HIGH,
        assignedTo: user2._id,
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
      },
      {
        title: "Optimize images and assets",
        description: "Compress and optimize all images for better performance",
        status: TaskStatusEnum.TODO,
        priority: TaskPriorityEnum.MEDIUM,
        assignedTo: user1._id,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
      {
        title: "Implement dark mode toggle",
        description: "Add dark mode functionality with user preference persistence",
        status: TaskStatusEnum.BACKLOG,
        priority: TaskPriorityEnum.LOW,
        assignedTo: null,
        dueDate: null,
      },
      {
        title: "Setup analytics tracking",
        description: "Integrate Google Analytics and set up custom event tracking",
        status: TaskStatusEnum.IN_REVIEW,
        priority: TaskPriorityEnum.MEDIUM,
        assignedTo: user2._id,
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      },
    ];

    // Project 2 Tasks (Mobile App)
    const tasks2 = [
      {
        title: "Setup React Native project",
        description: "Initialize React Native project with proper folder structure",
        status: TaskStatusEnum.DONE,
        priority: TaskPriorityEnum.HIGH,
        assignedTo: user1._id,
        dueDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      },
      {
        title: "Design login screen UI",
        description: "Create beautiful login and registration screens",
        status: TaskStatusEnum.DONE,
        priority: TaskPriorityEnum.HIGH,
        assignedTo: user2._id,
        dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      },
      {
        title: "Implement authentication flow",
        description: "Build authentication system with JWT tokens",
        status: TaskStatusEnum.IN_PROGRESS,
        priority: TaskPriorityEnum.HIGH,
        assignedTo: user1._id,
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      },
      {
        title: "Add push notifications",
        description: "Integrate Firebase Cloud Messaging for push notifications",
        status: TaskStatusEnum.TODO,
        priority: TaskPriorityEnum.MEDIUM,
        assignedTo: user2._id,
        dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      },
    ];

    // Project 3 Tasks (API Integration)
    const tasks3 = [
      {
        title: "Research payment gateway APIs",
        description: "Compare Stripe, PayPal, and Square APIs for integration",
        status: TaskStatusEnum.DONE,
        priority: TaskPriorityEnum.HIGH,
        assignedTo: user1._id,
        dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        title: "Integrate Stripe payment API",
        description: "Implement Stripe payment processing with webhooks",
        status: TaskStatusEnum.IN_PROGRESS,
        priority: TaskPriorityEnum.HIGH,
        assignedTo: user1._id,
        dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
      },
      {
        title: "Setup email service integration",
        description: "Integrate SendGrid for transactional emails",
        status: TaskStatusEnum.TODO,
        priority: TaskPriorityEnum.MEDIUM,
        assignedTo: user2._id,
        dueDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
      },
    ];

    // Project 4 Tasks (Content Strategy)
    const tasks4 = [
      {
        title: "Create content calendar",
        description: "Plan content for the next 3 months",
        status: TaskStatusEnum.DONE,
        priority: TaskPriorityEnum.HIGH,
        assignedTo: user3._id,
        dueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        title: "Write blog posts",
        description: "Write 5 blog posts about product features",
        status: TaskStatusEnum.IN_PROGRESS,
        priority: TaskPriorityEnum.MEDIUM,
        assignedTo: user3._id,
        dueDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
      },
      {
        title: "Design social media graphics",
        description: "Create graphics for Instagram and LinkedIn posts",
        status: TaskStatusEnum.TODO,
        priority: TaskPriorityEnum.LOW,
        assignedTo: null,
        dueDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
      },
    ];

    // Save all tasks
    for (const taskData of tasks1) {
      const task = new TaskModel({
        ...taskData,
        project: project1._id,
        workspace: workspace1._id,
        createdBy: adminUser._id,
      });
      await task.save({ session });
    }

    for (const taskData of tasks2) {
      const task = new TaskModel({
        ...taskData,
        project: project2._id,
        workspace: workspace1._id,
        createdBy: adminUser._id,
      });
      await task.save({ session });
    }

    for (const taskData of tasks3) {
      const task = new TaskModel({
        ...taskData,
        project: project3._id,
        workspace: workspace1._id,
        createdBy: user1._id,
      });
      await task.save({ session });
    }

    for (const taskData of tasks4) {
      const task = new TaskModel({
        ...taskData,
        project: project4._id,
        workspace: workspace2._id,
        createdBy: adminUser._id,
      });
      await task.save({ session });
    }

    console.log("✅ Tasks created successfully");

    await session.commitTransaction();
    console.log("✅ Transaction committed");

    session.endSession();
    console.log("✅ Session ended");

    console.log("\n🎉 Dummy data seeding completed successfully!");
    console.log("\n📝 Test Accounts Created:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("👨‍💼 ADMIN ACCOUNT:");
    console.log("   Email: admin@teamsync.com");
    console.log("   Password: admin123");
    console.log("   Role: Owner");
    console.log("");
    console.log("👤 USER ACCOUNT 1:");
    console.log("   Email: john@teamsync.com");
    console.log("   Password: user123");
    console.log("   Role: Admin in Development Team");
    console.log("");
    console.log("👤 USER ACCOUNT 2:");
    console.log("   Email: sarah@teamsync.com");
    console.log("   Password: user123");
    console.log("   Role: Member in Development Team");
    console.log("");
    console.log("👤 USER ACCOUNT 3:");
    console.log("   Email: mike@teamsync.com");
    console.log("   Password: user123");
    console.log("   Role: Admin in Marketing Squad");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("\n📊 Summary:");
    console.log(`   Users: 4`);
    console.log(`   Workspaces: 2`);
    console.log(`   Projects: 4`);
    console.log(`   Tasks: ${tasks1.length + tasks2.length + tasks3.length + tasks4.length}`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error during seeding:", error);
    process.exit(1);
  }
};

seedDummyData().catch((error) => {
  console.error("❌ Error running seed script:", error);
  process.exit(1);
});
