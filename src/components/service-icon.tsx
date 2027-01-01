import {
  AppWindow,
  BookOpen,
  Bot,
  Clapperboard,
  CloudUpload,
  FileSearch,
  LayoutDashboard,
  MessageSquareText,
  Palette,
  ShieldCheck,
  Star,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon as Name } from "@/content/services";

const icons: Record<Name, LucideIcon> = {
  brand: Star,
  art: Palette,
  editorial: BookOpen,
  motion: Clapperboard,
  web: AppWindow,
  app: LayoutDashboard,
  security: ShieldCheck,
  hosting: CloudUpload,
  ai: Workflow,
  llm: MessageSquareText,
  agent: Bot,
  knowledge: FileSearch,
};

export function ServiceIcon({ name, size = 38 }: { name: Name; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.4} aria-hidden="true" />;
}
