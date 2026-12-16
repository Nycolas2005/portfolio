import { ArrowUpRight } from 'lucide-react'
import type { SocialLink } from '../../data/socialLinks'

interface SocialCardProps {
  link: SocialLink
}

export function SocialCard({ link }: SocialCardProps) {
  const Icon = link.icon
  const externalProps = link.external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : undefined

  return (
    <a
      className="social-card"
      href={link.href}
      aria-label={link.label}
      {...externalProps}
    >
      <ArrowUpRight
        className="social-card-arrow"
        size={16}
        aria-hidden="true"
      />
      <Icon className="social-card-icon" aria-hidden="true" />
      <span className="social-card-label">{link.label}</span>
    </a>
  )
}
