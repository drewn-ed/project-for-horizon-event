import { ModulePage } from "@/components/module-page";
import { modules } from "@/lib/dashboard-data";

export default function HealthPage() {
  return <ModulePage {...modules.health} />;
}
