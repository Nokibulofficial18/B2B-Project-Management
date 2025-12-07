import { Separator } from "@/components/ui/separator";
import ProjectAnalytics from "@/components/workspace/project/project-analytics";
import ProjectHeader from "@/components/workspace/project/project-header";
import TaskTable from "@/components/workspace/task/task-table";
import { AIProjectAnalyzer } from "@/components/ai/ai-project-analyzer";
import { useParams } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ProjectDetails = () => {
  const { projectId } = useParams<{ projectId: string }>();

  return (
    <div className="w-full space-y-6 py-4 md:pt-3">
      <ProjectHeader />
      <div className="space-y-5">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="space-y-5 mt-4">
            <ProjectAnalytics />
            <Separator />
            {/* {Task Table} */}
            <TaskTable />
          </TabsContent>
          <TabsContent value="ai-insights" className="mt-4">
            {projectId && <AIProjectAnalyzer projectId={projectId} />}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProjectDetails;
