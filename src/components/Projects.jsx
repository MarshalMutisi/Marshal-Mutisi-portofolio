import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Check, Star } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { Section, SectionHeading, Reveal, Tag, Spotlight, buttonClass, ButtonIcon } from './ui'
import { featuredProject as fp, projects } from '../data'

const FILTERS = ['All', ...new Set(projects.map((p) => p.category))]
const countFor = (filter) => (filter === 'All' ? projects.length : projects.filter((p) => p.category === filter).length)

// primary: white button with an arrow circle (live links). Otherwise a glassy outline.
const LinkButton = ({ href, primary, children }) => (
    <a href={href} target='_blank' rel='noreferrer' className={buttonClass(primary ? 'light' : 'ghost', 'sm', primary)}>
        {children}
        {primary && <ButtonIcon icon={ArrowUpRight} direction='up-right' variant='light' size='sm' />}
    </a>
)

const FeaturedProject = () => (
    <Reveal>
        <article className='beam-border grid overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-2'>
            <div className='flex flex-col p-6 sm:p-10'>
                <div className='mb-5 flex flex-wrap items-center gap-3'>
                    <span className='inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent-soft sm:text-[13px]'>
                        <Star size={14} /> Featured · Latest
                    </span>
                    {fp.date && <span className='font-mono text-xs text-subtle sm:text-[13px]'>{fp.date}</span>}
                </div>
                <h3 className='text-3xl font-semibold tracking-tight text-fg sm:text-4xl'>{fp.title}</h3>
                <p className='mt-4 text-base leading-relaxed text-muted sm:text-lg'>{fp.summary}</p>

                <ul className='mt-6 space-y-3'>
                    {fp.highlights.map((h) => (
                        <li key={h} className='flex gap-3 text-base leading-relaxed text-muted'>
                            <Check size={18} className='mt-1 shrink-0 text-accent-soft' />
                            {h}
                        </li>
                    ))}
                </ul>

                {/* Phones: one row per stat. Wider: three tiles, with the value sized to fit
                    the tile at each layout (the tiles are narrowest at lg, beside the image). */}
                <div className='mt-7 grid gap-2.5 sm:grid-cols-3 sm:gap-3'>
                    {fp.metrics.map((m) => (
                        <div
                            key={m.label}
                            className='flex items-baseline gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3 sm:block sm:p-4 lg:p-3.5 xl:p-4'
                        >
                            <p className='font-display text-xl font-semibold tracking-tight whitespace-nowrap text-fg sm:text-2xl lg:text-lg xl:text-2xl'>
                                {m.value}
                            </p>
                            <p className='text-sm text-subtle sm:mt-0.5'>{m.label}</p>
                        </div>
                    ))}
                </div>

                <div className='mt-7 flex flex-wrap gap-2'>
                    {fp.tags.map((t) => (
                        <Tag key={t} large>
                            {t}
                        </Tag>
                    ))}
                </div>

                <div className='mt-8 flex gap-3'>
                    <LinkButton href={fp.link} primary>
                        Live demo
                    </LinkButton>
                    {fp.github && (
                        <LinkButton href={fp.github}>
                            <SiGithub size={14} /> Source
                        </LinkButton>
                    )}
                </div>
            </div>

            <a
                href={fp.link}
                target='_blank'
                rel='noreferrer'
                className='group relative block aspect-[4/3] overflow-hidden border-t border-line bg-surface-2 sm:aspect-[16/10] lg:aspect-auto lg:border-t-0 lg:border-l'
            >
                <div className='absolute inset-0 bg-linear-to-br from-accent/25 via-accent/5 to-transparent' />
                <div className='absolute top-8 left-8 right-0 bottom-0 overflow-hidden rounded-tl-xl border-t border-l border-line-strong shadow-2xl shadow-black/60 sm:top-10 sm:left-10'>
                    <img
                        src={fp.image}
                        alt={`${fp.title} screenshot`}
                        className='size-full origin-top-left object-cover object-[12%_0%] transition-transform duration-500 group-hover:scale-[1.03]'
                    />
                </div>
            </a>
        </article>
    </Reveal>
)

const hostOf = (url) => {
    try {
        return new URL(url).hostname.replace(/^www\./, '')
    } catch {
        return 'github.com'
    }
}

// Screenshot shown inside a small browser window so mixed light/dark images look consistent.
// `ratio` sets the screenshot's shape (the wide tile shows the whole ~2.1:1 image).
const BrowserFrame = ({ image, title, url, ratio = 'aspect-[16/10]' }) => (
    <div className='overflow-hidden rounded-t-lg border border-b-0 border-line-strong bg-bg shadow-lg shadow-black/40'>
        <div className='flex items-center gap-1.5 border-b border-line bg-surface-2 px-3 py-2'>
            <span className='size-2 rounded-full bg-[#ff5f57]/80' />
            <span className='size-2 rounded-full bg-[#febc2e]/80' />
            <span className='size-2 rounded-full bg-[#28c840]/80' />
            <span className='ml-2 min-w-0 truncate rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-subtle'>
                {hostOf(url)}
            </span>
        </div>
        <div className={`overflow-hidden ${ratio}`}>
            <img
                src={image}
                alt={`${title} screenshot`}
                loading='lazy'
                className='size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]'
            />
        </div>
    </div>
)

const Tags = ({ tags, max }) => (
    <div className='flex flex-wrap items-center gap-1.5'>
        {tags.slice(0, max).map((t) => (
            <Tag key={t} large>
                {t}
            </Tag>
        ))}
        {tags.length > max && <span className='px-1 font-mono text-xs text-subtle'>+{tags.length - max}</span>}
    </div>
)

const Links = ({ link, github }) => (
    <div className='flex gap-2'>
        {link && (
            <LinkButton href={link} primary>
                Live
            </LinkButton>
        )}
        <LinkButton href={github}>
            <SiGithub size={14} /> Code
        </LinkButton>
    </div>
)

const CardText = ({ category, title, description, titleClass, descClass }) => (
    <>
        <p className='mb-2 font-mono text-xs tracking-wider text-accent-soft uppercase'>{category}</p>
        <h3 className={`font-semibold tracking-tight text-fg ${titleClass}`}>{title}</h3>
        <p className={`mt-2.5 flex-1 leading-relaxed text-muted ${descClass}`}>{description}</p>
    </>
)

const cardClass =
    'group h-full overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-line-strong'

const ProjectCard = ({ title, description, category, tags, github, link, image }) => (
    <Spotlight as='article' className={`flex flex-col ${cardClass}`}>
        <div className='border-b border-line bg-linear-to-b from-accent/10 to-transparent px-3 pt-3'>
            <BrowserFrame image={image} title={title} url={link || github} />
        </div>
        <div className='flex flex-1 flex-col p-6'>
            <CardText
                category={category}
                title={title}
                description={description}
                titleClass='text-xl'
                descClass='text-[15px]'
            />
            <div className='mt-5'>
                <Tags tags={tags} max={4} />
            </div>
            <div className='mt-6'>
                <Links link={link} github={github} />
            </div>
        </div>
    </Spotlight>
)

// Bento tile spanning two columns: the whole screenshot across the top, text below.
const WideProjectCard = ({ title, description, category, tags, github, link, image }) => (
    <Spotlight as='article' className={`flex flex-col ${cardClass}`}>
        <div className='border-b border-line bg-linear-to-br from-accent/20 via-accent/5 to-transparent px-3 pt-3 lg:px-6 lg:pt-6'>
            <BrowserFrame image={image} title={title} url={link || github} ratio='aspect-[16/10] lg:aspect-[2.1/1]' />
        </div>
        <div className='flex flex-1 flex-col gap-6 p-6 lg:grid lg:grid-cols-[1.5fr_1fr] lg:gap-8 lg:p-7'>
            <div className='flex flex-col'>
                <CardText
                    category={category}
                    title={title}
                    description={description}
                    titleClass='text-xl sm:text-2xl'
                    descClass='text-[15px]'
                />
            </div>
            <div className='flex flex-col justify-end gap-6'>
                <Tags tags={tags} max={6} />
                <Links link={link} github={github} />
            </div>
        </div>
    </Spotlight>
)

// Pill-style filter with a highlight that slides to the selected option.
const FilterTabs = ({ value, onChange }) => (
    <div
        role='group'
        aria-label='Filter projects'
        className='-mx-4 flex max-w-[100vw] overflow-x-auto pr-12 pl-4 [scrollbar-width:none] [mask-image:linear-gradient(to_right,#000_calc(100%-3rem),transparent)] sm:mx-0 sm:px-0 sm:[mask-image:none]'
    >
        <div className='flex shrink-0 gap-1 rounded-full border border-line bg-white/[0.02] p-1'>
            {FILTERS.map((f) => (
                <button
                    key={f}
                    onClick={() => onChange(f)}
                    aria-pressed={value === f}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                        value === f ? 'text-fg' : 'text-muted hover:text-fg'
                    }`}
                >
                    {value === f && (
                        <motion.span
                            layoutId='project-filter'
                            className='absolute inset-0 rounded-full bg-white/[0.09] ring-1 ring-white/10 ring-inset'
                            transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                        />
                    )}
                    <span className='relative'>{f}</span>
                    <span className='relative ml-1.5 font-mono text-xs text-subtle'>{countFor(f)}</span>
                </button>
            ))}
        </div>
    </div>
)

const Projects = () => {
    const [filter, setFilter] = useState('All')
    const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

    return (
        <Section id='projects'>
            <SectionHeading
                eyebrow='04 · Projects'
                title='Selected work.'
                description='AI products, automation systems and full-stack apps, all deployed and running.'
            />

            <FeaturedProject />

            <Reveal className='mt-14 mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
                <h3 className='text-2xl font-semibold tracking-tight text-fg'>More projects</h3>
                <FilterTabs value={filter} onChange={setFilter} />
            </Reveal>

            <AnimatePresence mode='wait' initial={false}>
                <motion.div
                    key={filter}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'
                >
                    {visible.map((p, i) => {
                        const wide = filter === 'All' && p.wide
                        return (
                            <Reveal
                                key={p.title}
                                delay={(i % 3) * 0.06}
                                className={`h-full min-w-0 ${wide ? 'lg:col-span-2' : ''}`}
                            >
                                {wide ? <WideProjectCard {...p} /> : <ProjectCard {...p} />}
                            </Reveal>
                        )
                    })}
                </motion.div>
            </AnimatePresence>

            <Reveal className='mt-10 text-center'>
                <a
                    href='https://github.com/MarshalMutisi?tab=repositories'
                    target='_blank'
                    rel='noreferrer'
                    className='inline-flex items-center gap-1.5 rounded-lg px-4 py-3 text-[15px] text-muted transition-colors hover:bg-white/5 hover:text-fg'
                >
                    See everything on GitHub <ArrowUpRight size={16} />
                </a>
            </Reveal>
        </Section>
    )
}

export default Projects
