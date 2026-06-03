"use client";

import * as LucideIcons from "lucide-react";
import type { LucideProps } from "lucide-react";

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  // Normalize: "book-open" → "BookOpen", "code-2" → "Code2"
  const pascalCase = name
    .split(/[-_\s]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

  const Icon = (LucideIcons as Record<string, React.ComponentType<LucideProps>>)[pascalCase];

  if (!Icon) {
    // Graceful fallback
    const Fallback = LucideIcons.BookOpen;
    return <Fallback {...props} />;
  }

  return <Icon {...props} />;
}
