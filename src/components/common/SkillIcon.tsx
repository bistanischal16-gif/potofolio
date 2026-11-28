import {
  Atom,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Layout,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Palette,
  Braces,
  Atom,
  Terminal,
  Cpu,
  GitBranch,
  Github,
  FileCode2,
  Database,
  Server,
  Globe,
  Layers,
  Layout,
  Wrench,
  Sparkles,
};

export const AVAILABLE_SKILL_ICONS = Object.keys(ICON_MAP);

export function SkillIcon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name] || Code2;
  return <Icon className={className} />;
}
