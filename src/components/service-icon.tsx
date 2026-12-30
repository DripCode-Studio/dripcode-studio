import {
  AppWindow,
  BookOpen,
  Clapperboard,
  CloudUpload,
  LayoutDashboard,
  Palette,
  ShieldCheck,
  Star,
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
};

export function ServiceIcon({ name, size = 38 }: { name: Name; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.4} aria-hidden="true" />;
}
