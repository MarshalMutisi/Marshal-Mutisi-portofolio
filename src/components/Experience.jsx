import React from 'react'
import { Briefcase, GraduationCap, Rocket, ArrowRight } from 'lucide-react'
import { Section, SectionHeading, Reveal, Tag, Spotlight } from './ui'
import { Timeline } from './Timeline'
import { experiences, education, featuredProject } from '../data'
import { scrollToId } from '../lib/lenis'

// First four-digit year in a string, e.g. 'Jan 2025 – Jun 2025' -> '2025'.
const startYear = (range) => range.match(/\d{4}/)?.[0]

const Kind = ({ icon: Icon, children }) => (
    <p className='mb-3.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-subtle sm:text-[13px]'>
        <Icon size={15} className='text-accent-soft' />
        {children}
    </p>
)

const WorkCard = ({ exp }) => (
    <Spotlight className='rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong sm:p-6'>
        <Kind icon={Briefcase}>Work</Kind>
        <div className='flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between'>
            <div>
                <h3 className='text-xl font-semibold tracking-tight text-fg sm:text-2xl'>{exp.role}</h3>
                <p className='mt-1.5 text-base text-accent-soft sm:text-lg'>
                    {exp.company}
                    {exp.location && <span className='text-subtle'> · {exp.location}</span>}
                </p>
            </div>
            <span className='shrink-0 font-mono text-sm text-subtle sm:pt-2'>{exp.duration}</span>
        </div>

        <p className='mt-4 text-base leading-relaxed text-muted sm:text-lg'>{exp.description}</p>

        <ul className='mt-5 space-y-2.5'>
            {exp.responsibilities.map((item) => (
                <li key={item} className='flex gap-3 text-base leading-relaxed text-muted'>
                    <span className='mt-2.5 size-1.5 shrink-0 rounded-full bg-accent-soft' />
                    {item}
                </li>
            ))}
        </ul>

        <div className='mt-6 flex flex-wrap gap-2'>
            {exp.tags.map((t) => (
                <Tag key={t} large>
                    {t}
                </Tag>
            ))}
        </div>
    </Spotlight>
)

const MilestoneCard = ({ icon, kind, title, meta, date, children }) => (
    <Spotlight className='rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong sm:p-6'>
        <Kind icon={icon}>{kind}</Kind>
        <div className='flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4'>
            <h3 className='text-xl font-semibold tracking-tight text-fg'>{title}</h3>
            <span className='shrink-0 font-mono text-sm text-subtle sm:pt-1'>{date}</span>
        </div>
        {meta && <p className='mt-1.5 text-base text-accent-soft'>{meta}</p>}
        {children}
    </Spotlight>
)

const ProjectMilestone = () => (
    <MilestoneCard icon={Rocket} kind='Project · Featured' title={featuredProject.title} date={featuredProject.date}>
        <p className='mt-3 text-base leading-relaxed text-muted'>{featuredProject.summary}</p>
        <div className='mt-4 flex flex-wrap items-center gap-2'>
            {featuredProject.tags.slice(0, 5).map((t) => (
                <Tag key={t} large>
                    {t}
                </Tag>
            ))}
            {featuredProject.tags.length > 5 && (
                <span className='font-mono text-xs text-subtle sm:text-[13px]'>+{featuredProject.tags.length - 5} more</span>
            )}
        </div>
        <a
            href='#projects'
            onClick={(e) => {
                e.preventDefault()
                scrollToId('projects')
            }}
            className='group mt-5 inline-flex items-center gap-1.5 text-base font-medium text-accent-soft transition-colors hover:text-fg'
        >
            See the project
            <ArrowRight size={17} className='transition-transform group-hover:translate-x-0.5' />
        </a>
    </MilestoneCard>
)

const schoolLine = (
    <>
        {education.school}
        <span className='text-subtle'> · {education.location}</span>
    </>
)

// Everything on the timeline, tagged with the year it belongs to.
// Within a year, items keep this order.
const items = [
    ...experiences.map((exp) => ({ year: startYear(exp.duration), node: <WorkCard exp={exp} /> })),
    { year: startYear(featuredProject.date), node: <ProjectMilestone /> },
    {
        year: education.end,
        node: (
            <MilestoneCard
                icon={GraduationCap}
                kind='Education · Graduated'
                title={education.degree}
                meta={schoolLine}
                date={`${education.start} – ${education.end}`}
            />
        ),
    },
    {
        year: education.start,
        node: (
            <MilestoneCard
                icon={GraduationCap}
                kind='Education'
                title={`Started ${education.degree}`}
                meta={schoolLine}
                date={education.start}
            />
        ),
    },
]

// One timeline entry per year, most recent first.
const entries = [...new Set(items.map((item) => item.year))]
    .sort((a, b) => b - a)
    .map((year) => ({
        label: year,
        content: (
            <div className='space-y-4'>
                {items
                    .filter((item) => item.year === year)
                    .map((item, i) => (
                        <Reveal key={i} delay={i * 0.08}>
                            {item.node}
                        </Reveal>
                    ))}
            </div>
        ),
    }))

const Experience = () => (
    <Section id='experience'>
        <SectionHeading
            eyebrow='03 · Experience'
            title='My journey so far.'
            description='Work, study and the projects in between, most recent first.'
        />
        <Timeline entries={entries} />
    </Section>
)

export default Experience
