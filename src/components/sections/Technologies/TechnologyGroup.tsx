import type { Ref } from 'react'
import type { TechnologyCategory } from '../../../types/technology'
import { TechnologyBadge } from './TechnologyBadge'

interface TechnologyGroupProps {
  category: TechnologyCategory
  index: number
  groupRef: Ref<HTMLElement>
}

export function TechnologyGroup({ category, index, groupRef }: TechnologyGroupProps) {
  const Icon = category.icon
  const identifier = String(index + 1).padStart(2, '0')

  return (
    <article
      className="technology-category"
      data-category={category.id}
      ref={groupRef}
    >
      <header className="technology-category-heading">
        <span className="technology-category-index">{identifier}</span>
        <Icon className="technology-category-icon" aria-hidden="true" size={18} strokeWidth={1.7} />
        <h3>{category.title}</h3>
      </header>

      <div className="technology-badges">
        {category.technologies.map((technology) => (
          <TechnologyBadge key={technology.id} technology={technology} />
        ))}
      </div>
    </article>
  )
}
