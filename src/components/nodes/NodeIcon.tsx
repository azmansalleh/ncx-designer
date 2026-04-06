import * as LucideIcons from 'lucide-react'
import type { LucideProps } from 'lucide-react'

interface NodeIconProps extends LucideProps {
  name: string
}

export function NodeIcon({ name, ...props }: NodeIconProps) {
  const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<LucideProps>>)[name]
  if (!Icon) return <LucideIcons.Box {...props} />
  return <Icon {...props} />
}
