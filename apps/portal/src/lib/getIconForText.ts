import {
  Activity,
  BadgeCheck,
  BarChart3,
  Bell,
  BellRing,
  CheckSquare,
  Clock3,
  Columns3,
  Cpu,
  FileSpreadsheet,
  FileUp,
  FileText,
  Gauge,
  GitCompare,
  Globe2,
  History,
  LayoutDashboard,
  Network,
  Plug,
  Search,
  SlidersHorizontal,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const keywordIcons: Array<[RegExp, LucideIcon]> = [
  [/\bdashboard|workspace|overview\b/i, LayoutDashboard],
  [/\bupload|excel|spreadsheet|csv|file\b/i, FileUp],
  [/\bsecurity|secure|role|permission|fraud|protect\b/i, ShieldCheck],
  [/\bai\b|artificial intelligence|insight|intelligen/i, Sparkles],
  [/\breport|analytics|metric|performance|chart\b/i, BarChart3],
  [/\busers?|teams?|operators?|customers?\b/i, UsersRound],
  [/\balerts?|notification|alarm\b/i, Bell],
  [/\bsearch|filter|discover|find\b/i, Search],
  [/\bhistory|snapshot|timeline|audit|trend\b/i, History],
  [/\bintegration|api\b|connect|interoperab/i, Plug],
  [/\bnetwork|roaming|signal|connectivity\b/i, Network],
  [/\bmonitor|health|status|real.?time\b/i, Activity],
  [/\bcapacity|traffic|volume|usage\b/i, Gauge],
  [/\btime|schedule|duration|latency\b/i, Clock3],
  [/\bglobal|region|country|international\b/i, Globe2],
  [/\bexcel|spreadsheet\b/i, FileSpreadsheet],
];

const fallbackIcons: LucideIcon[] = [
  LayoutDashboard,
  FileSpreadsheet,
  ShieldCheck,
  Sparkles,
  BarChart3,
  UsersRound,
  Bell,
  Search,
  History,
  Plug,
  Network,
  Gauge,
];

export const CONTENT_ICON_TONES = [
  'border-blue-200 bg-blue-50 text-blue-700',
  'border-violet-200 bg-violet-50 text-violet-700',
  'border-cyan-200 bg-cyan-50 text-cyan-700',
  'border-emerald-200 bg-emerald-50 text-emerald-700',
  'border-amber-200 bg-amber-50 text-amber-700',
  'border-indigo-200 bg-indigo-50 text-indigo-700',
] as const;

export function getIconForText(
  text: string,
  index: number,
  preferredIconName?: string | null,
  previousIcon?: LucideIcon,
): LucideIcon {
  let selected: LucideIcon | undefined;
  for (const [pattern, Icon] of keywordIcons) {
    if (pattern.test(text)) {
      selected = Icon;
      break;
    }
  }

  if (!selected && preferredIconName && preferredIconName !== 'ShieldCheck') {
    const preferred = iconNames[preferredIconName];
    if (preferred) selected = preferred;
  }

  if (!selected) {
    selected =
      fallbackIcons[((index % fallbackIcons.length) + fallbackIcons.length) % fallbackIcons.length]!;
  }
  if (selected !== previousIcon) return selected;

  for (let offset = 1; offset <= fallbackIcons.length; offset += 1) {
    const alternative = fallbackIcons[(index + offset) % fallbackIcons.length]!;
    if (alternative !== previousIcon) return alternative;
  }
  return selected;
}

export function getIconsForTexts(
  items: ReadonlyArray<{ text: string; preferredIconName?: string | null }>,
): LucideIcon[] {
  const icons: LucideIcon[] = [];
  for (const [index, item] of items.entries()) {
    icons.push(
      getIconForText(item.text, index, item.preferredIconName, icons[index - 1]),
    );
  }
  return icons;
}

const iconNames: Record<string, LucideIcon> = {
  Activity,
  BadgeCheck,
  BarChart3,
  Bell,
  BellRing,
  CheckSquare,
  Clock3,
  Columns3,
  Cpu,
  FileSpreadsheet,
  FileUp,
  FileText,
  Gauge,
  GitCompare,
  Globe2,
  History,
  LayoutDashboard,
  Network,
  Plug,
  Search,
  SlidersHorizontal,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
};
