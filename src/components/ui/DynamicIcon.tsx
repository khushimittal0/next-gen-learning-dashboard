import * as LucideIcons from 'lucide-react';

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
}

export function DynamicIcon({ name, className, size = 24 }: DynamicIconProps) {
  // Look up icon dynamically in LucideIcons mapping
  const IconComponent = (LucideIcons as any)[name];

  if (!IconComponent) {
    // Graceful fallback to a generic education/learning icon
    const Fallback = LucideIcons.BookOpen;
    return <Fallback className={className} size={size} />;
  }

  return <IconComponent className={className} size={size} />;
}
