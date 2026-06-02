import { ModulePage } from "@/components/module-page";
import { modules } from "@/lib/dashboard-data";

export default function ProjectsPage() {
  return <ModulePage {...modules.projects} />;
}
