import { Download } from 'lucide-react'
import { resume } from '../../data/socialLinks'

export function ResumeButton() {
  if (!resume.available) {
    return (
      <button className="resume-button" type="button" disabled>
        <Download size={18} aria-hidden="true" />
        <span>Baixar currículo</span>
      </button>
    )
  }

  return (
    <a
      className="resume-button"
      href={`${import.meta.env.BASE_URL}${resume.path}`}
      download={resume.fileName}
    >
      <Download size={18} aria-hidden="true" />
      <span>Baixar currículo</span>
    </a>
  )
}
