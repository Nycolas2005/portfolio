import {
  BrainCircuit,
  Code2,
  Cloud,
  Container,
  Database,
  FileSearch,
  Ticket,
  Layers,
  Network,
  Server,
  Smartphone,
  Webhook,
  Workflow,
} from 'lucide-react'
import {
  SiBruno,
  SiCss,
  SiDart,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHarbor,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiMongodb,
  SiN8N,
  SiGmail,
  SiGoogle,
  SiWhatsapp,
  SiNextdotjs,
  SiNodedotjs,
  SiPodman,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiShadcnui,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { SiDotnet } from 'react-icons/si'
import type { Technology, TechnologyCategory } from '../types/technology'

const makeTechnology = (
  category: string,
  id: string,
  name: string,
  icon: Technology['icon'],
): Technology => ({ id, name, category, icon })

export const technologyCategories: TechnologyCategory[] = [
  {
    id: 'front-end',
    title: 'Front-end',
    icon: Code2,
    technologies: [
      makeTechnology('front-end', 'react', 'React', SiReact),
      makeTechnology('front-end', 'nextjs', 'Next.js', SiNextdotjs),
      makeTechnology('front-end', 'typescript', 'TypeScript', SiTypescript),
      makeTechnology('front-end', 'javascript', 'JavaScript', SiJavascript),
      makeTechnology('front-end', 'html5', 'HTML5', SiHtml5),
      makeTechnology('front-end', 'css3', 'CSS3', SiCss),
      makeTechnology(
        'front-end',
        'tailwind-css',
        'Tailwind CSS',
        SiTailwindcss,
      ),
      makeTechnology('front-end', 'shadcn-ui', 'Shadcn/UI', SiShadcnui),
    ],
  },
  {
    id: 'back-end',
    title: 'Back-end',
    icon: Server,
    technologies: [
      makeTechnology('back-end', 'python', 'Python', SiPython),
      makeTechnology('back-end', 'c-sharp', 'C#', SiDotnet),
      makeTechnology('back-end', 'fastapi', 'FastAPI', SiFastapi),
      makeTechnology('back-end', 'nodejs', 'Node.js', SiNodedotjs),
      makeTechnology('back-end', 'express', 'Express', SiExpress),
    ],
  },
  {
    id: 'databases',
    title: 'Banco de dados e persistência',
    icon: Database,
    technologies: [
      makeTechnology('databases', 'mongodb', 'MongoDB', SiMongodb),
      makeTechnology(
        'databases',
        'microsoft-sql-server',
        'Microsoft SQL Server',
        Database,
      ),
      makeTechnology('databases', 'postgresql', 'PostgreSQL', SiPostgresql),
      makeTechnology('databases', 'supabase', 'Supabase', SiSupabase),
      makeTechnology('databases', 'firebase', 'Firebase', SiFirebase),
      makeTechnology('databases', 'prisma-orm', 'Prisma ORM', SiPrisma),
    ],
  },
  {
    id: 'devops',
    title: 'DevOps e infraestrutura',
    icon: Container,
    technologies: [
      makeTechnology('devops', 'docker', 'Docker', SiDocker),
      makeTechnology('devops', 'podman', 'Podman', SiPodman),
      makeTechnology('devops', 'jenkins', 'Jenkins', SiJenkins),
      makeTechnology('devops', 'harbor', 'Harbor', SiHarbor),
      makeTechnology('devops', 'git', 'Git', SiGit),
      makeTechnology('devops', 'github', 'GitHub', SiGithub),
      makeTechnology('devops', 'azure-devops', 'Azure DevOps', Cloud),
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Inteligência artificial',
    icon: BrainCircuit,
    technologies: [
      makeTechnology(
        'artificial-intelligence',
        'azure-ai-foundry',
        'Azure AI Foundry',
        BrainCircuit,
      ),
      makeTechnology('artificial-intelligence', 'rag', 'RAG', FileSearch),
      makeTechnology(
        'artificial-intelligence',
        'embeddings',
        'Embeddings',
        Layers,
      ),
      makeTechnology('artificial-intelligence', 'llms', 'LLMs', Network),
    ],
  },
  {
    id: 'tools-and-apis',
    title: 'Ferramentas e APIs',
    icon: Workflow,
    technologies: [
      makeTechnology('tools-and-apis', 'bruno', 'Bruno', SiBruno),
      makeTechnology(
        'tools-and-apis',
        'visual-studio-code',
        'Visual Studio Code',
        Code2,
      ),
      makeTechnology(
        'tools-and-apis',
        'sql-server-management-studio',
        'SQL Server Management Studio',
        Database,
      ),
      makeTechnology('tools-and-apis', 'figma', 'Figma', SiFigma),
      makeTechnology('tools-and-apis', 'n8n', 'n8n', SiN8N),
      makeTechnology('tools-and-apis', 'rest-apis', 'APIs REST', Network),
      makeTechnology('tools-and-apis', 'webhooks', 'Webhooks', Webhook),
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    icon: Smartphone,
    technologies: [
      makeTechnology('mobile', 'flutter', 'Flutter', SiFlutter),
      makeTechnology('mobile', 'dart', 'Dart', SiDart),
    ],
  },
]

export const allTechnologies = technologyCategories.flatMap(
  (category) => category.technologies,
)

export const professionalTechnologies = [
  ...allTechnologies,
  makeTechnology('tools-and-apis', 'glpi', 'GLPI', Ticket),
  makeTechnology('tools-and-apis', 'whatsapp', 'WhatsApp', SiWhatsapp),
  makeTechnology('tools-and-apis', 'gmail', 'Gmail', SiGmail),
  makeTechnology('tools-and-apis', 'google', 'Serviços do Google', SiGoogle),
  makeTechnology('tools-and-apis', 'apis', 'APIs', Network),
]
