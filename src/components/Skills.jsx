import React from 'react'
import {
    SiReact, SiTailwindcss, SiJavascript, SiNodedotjs, SiMongodb, SiNextdotjs, SiTypescript,
    SiPython, SiDocker, SiExpress, SiPostgresql, SiMysql, SiSpringboot, SiFastapi, SiLangchain,
    SiGooglegemini, SiSupabase, SiPhp, SiGit, SiVercel, SiRender, SiOpenai, SiAnthropic, SiClaude,
    SiPydantic, SiScikitlearn, SiGithubactions, SiLinux, SiAmazonwebservices, SiHtml5, SiCss3,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import {
    Aperture, Hexagon, Activity, GitBranch, Plug, Brain, Layout, Server, Database, Cloud, Workflow, Network,
    Layers, Zap, Code2, Gauge, FlaskConical, ScanSearch, Bug, ShieldCheck, MessageSquareText, Languages,
    TestTube2, ServerCog,
} from 'lucide-react'
import { Section, SectionHeading, Reveal, Spotlight } from './ui'

const groups = [
    {
        title: 'AI Engineering & Automation',
        icon: Brain,
        blurb: 'Agents, retrieval, LLM APIs and workflow automation.',
        wide: true,
        items: [
            { name: 'LangChain', icon: SiLangchain },
            { name: 'LangGraph', icon: GitBranch },
            { name: 'Pydantic AI', icon: SiPydantic },
            { name: 'n8n', icon: Workflow },
            { name: 'MCP', icon: Plug },
            { name: 'MCP Server Development', icon: ServerCog },
            { name: 'RAG', icon: Layers },
            { name: 'Multi-Agent', icon: Network },
            { name: 'OpenAI API', icon: SiOpenai },
            { name: 'Anthropic API', icon: SiAnthropic },
            { name: 'Groq API', icon: Zap },
            { name: 'Gemini API', icon: SiGooglegemini },
            { name: 'Claude Code', icon: SiClaude },
            { name: 'Prompt Engineering', icon: MessageSquareText },
            { name: 'NLP', icon: Languages },
            { name: 'Machine Learning (scikit-learn)', icon: SiScikitlearn },
        ],
    },
    {
        title: 'Languages',
        icon: Code2,
        blurb: 'What I write it all in.',
        items: [
            { name: 'Python', icon: SiPython },
            { name: 'TypeScript', icon: SiTypescript },
            { name: 'JavaScript', icon: SiJavascript },
            { name: 'Java', icon: FaJava },
            { name: 'SQL', icon: Database },
        ],
    },
    {
        title: 'LLM Evaluation & Observability',
        icon: Gauge,
        blurb: 'Measuring, tracing and hardening AI systems.',
        wide: true,
        items: [
            { name: 'LangSmith', icon: Activity },
            { name: 'DeepEval', icon: FlaskConical },
            { name: 'LLM Tracing', icon: ScanSearch },
            { name: 'RAG Evaluation', icon: Layers },
            { name: 'Debugging', icon: Bug },
            { name: 'AI Security', icon: ShieldCheck },
        ],
    },
    {
        title: 'Frontend',
        icon: Layout,
        blurb: 'Fast, accessible interfaces.',
        items: [
            { name: 'React', icon: SiReact },
            { name: 'Next.js', icon: SiNextdotjs },
            { name: 'HTML', icon: SiHtml5 },
            { name: 'CSS', icon: SiCss3 },
            { name: 'Tailwind CSS', icon: SiTailwindcss },
        ],
    },
    {
        title: 'Backend',
        icon: Server,
        blurb: 'APIs and services.',
        items: [
            { name: 'FastAPI', icon: SiFastapi },
            { name: 'Node.js', icon: SiNodedotjs },
            { name: 'Express.js', icon: SiExpress },
            { name: 'Spring Boot', icon: SiSpringboot },
            { name: 'PHP', icon: SiPhp },
        ],
    },
    {
        title: 'Databases',
        icon: Database,
        blurb: 'Relational, document and vector databases.',
        items: [
            { name: 'PostgreSQL', icon: SiPostgresql },
            { name: 'MySQL', icon: SiMysql },
            { name: 'MongoDB', icon: SiMongodb },
            { name: 'Supabase (pgvector)', icon: SiSupabase },
            { name: 'ChromaDB', icon: Aperture },
            { name: 'Qdrant', icon: Hexagon },
        ],
    },
    {
        title: 'Cloud, DevOps & Testing',
        icon: Cloud,
        blurb: 'Shipping, running and testing it.',
        // Full width on tablets so the two-column grid ends without a gap
        wideTablet: true,
        items: [
            { name: 'Git', icon: SiGit },
            { name: 'GitHub Actions', icon: SiGithubactions },
            { name: 'Docker', icon: SiDocker },
            { name: 'Linux', icon: SiLinux },
            { name: 'AWS (basic)', icon: SiAmazonwebservices },
            { name: 'Vercel', icon: SiVercel },
            { name: 'Render', icon: SiRender },
            { name: 'Unit Testing', icon: TestTube2 },
        ],
    },
]

const Skills = () => (
    <Section id='skills'>
        <SectionHeading
            eyebrow='02 · Skills'
            title='A toolkit built around AI products.'
            description='From the model call to the database to the deploy, I work across the whole stack.'
        />

        <div className='grid grid-flow-dense gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {groups.map(({ title, icon: GroupIcon, blurb, items, wide, wideTablet }, i) => (
                <Reveal
                    key={title}
                    delay={i * 0.06}
                    className={wide ? 'md:col-span-2' : wideTablet ? 'md:col-span-2 lg:col-span-1' : ''}
                >
                    <Spotlight className='group h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong'>
                        <div className='mb-5 flex items-start gap-3'>
                            <span className='grid size-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-soft'>
                                <GroupIcon size={19} />
                            </span>
                            <div>
                                <h3 className='font-medium text-fg'>{title}</h3>
                                <p className='text-sm text-subtle'>{blurb}</p>
                            </div>
                        </div>
                        <ul className='flex flex-wrap gap-2'>
                            {items.map(({ name, icon: Icon }) => (
                                <li
                                    key={name}
                                    className='flex items-center gap-2 rounded-lg border border-line bg-white/[0.02] px-3 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg'
                                >
                                    <Icon size={15} />
                                    {name}
                                </li>
                            ))}
                        </ul>
                    </Spotlight>
                </Reveal>
            ))}
        </div>
    </Section>
)

export default Skills
