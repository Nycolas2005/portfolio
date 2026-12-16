import type { ElementType } from 'react'

export interface Technology {
  id: string
  name: string
  category: string
  icon: ElementType
  brandColor?: string
}

export interface TechnologyCategory {
  id: string
  title: string
  icon: ElementType
  technologies: Technology[]
}
