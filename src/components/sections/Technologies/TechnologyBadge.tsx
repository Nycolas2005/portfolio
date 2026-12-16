import type { Technology } from '../../../types/technology'

interface TechnologyBadgeProps {
  technology: Technology
}

export function TechnologyBadge({ technology }: TechnologyBadgeProps) {
  const Icon = technology.icon

  return (
    <span
      className="technology-badge"
      data-tech-id={technology.id}
      title={technology.id}
    >
      <Icon className="technology-badge-icon" aria-hidden="true" size={20} strokeWidth={1.8} />
      <span>{technology.name}</span>
    </span>
  )
}
