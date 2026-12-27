import {
  Bot,
  Briefcase,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Globe,
  Layers,
  Rocket,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export const iconMap = {
  Bot,
  Briefcase,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Globe,
  Layers,
  Rocket,
  Server,
  Sparkles,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;

export const iconNames = Object.keys(iconMap) as IconName[];

export function resolveIcon(name: string | null | undefined): LucideIcon {
  return iconMap[name as IconName] ?? Rocket;
}
