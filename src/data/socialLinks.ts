import type { ElementType } from 'react'
import { FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa6'
import { Mail } from 'lucide-react'
import { links } from '../content/portfolio'

export interface SocialLink {
  id: string
  label: string
  href: string
  icon: ElementType
  external: boolean
}

// WhatsApp: nenhum número foi configurado no projeto.
// Informe o número com código internacional (apenas dígitos, ex.: 5579999999999)
// e o card aparecerá automaticamente, sem alterar o componente visual.
export const whatsappNumber: string | null = null

const whatsappLink: SocialLink | null = whatsappNumber
  ? {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: `https://wa.me/${whatsappNumber}`,
      icon: FaWhatsapp,
      external: true,
    }
  : null

export const socialLinks: SocialLink[] = [
  whatsappLink,
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: links.linkedin,
    icon: FaLinkedin,
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    href: links.github,
    icon: FaGithub,
    external: true,
  },
  {
    id: 'email',
    label: 'E-mail',
    href: `mailto:${links.email}`,
    icon: Mail,
    external: false,
  },
].filter((link): link is SocialLink => link !== null)

// Currículo: substitua o arquivo em public/documents/ sem tocar no componente.
// Defina available como false caso o PDF ainda não exista.
export const resume = {
  path: 'documents/nycolas-davi-curriculo.pdf',
  fileName: 'Curriculo-Nycolas-Davi.pdf',
  available: true,
}
