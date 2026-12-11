import { useState } from 'react';
import { Layers } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface CategoryIconProps {
  iconPath: string | null | undefined;
  fallbackIcon?: LucideIcon;
  className?: string;
}

export function CategoryIcon({
  iconPath,
  fallbackIcon: FallbackIcon = Layers,
  className = 'h-5 w-5',
}: CategoryIconProps) {
  const [failedImagePath, setFailedImagePath] = useState<string | null>(null);

  if (!iconPath || failedImagePath === iconPath) {
    return <FallbackIcon className={className} aria-hidden="true" />;
  }

  return (
    <img
      key={iconPath}
      src={iconPath}
      alt=""
      aria-hidden="true"
      onError={() => setFailedImagePath(iconPath)}
      className={`${className} shrink-0 object-contain`}
    />
  );
}
