import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import {
    ArrowRight,
    Download,
    Mail,
    Bot,
    Database,
    UserCheck,
    Send,
    CheckCircle2,
    Loader2,
    MapPin,
} from 'lucide-react'
import { profile } from '../data'
import { SocialLinks, buttonClass, ButtonIcon } from './ui'
import { scrollToId } from '../lib/lenis'

// The demo run: how long each step stays active (ms), and what it says while it runs.
const steps = [
    { icon: Mail, label: 'Customer email received', meta: 'Inbox → webhook', ms: 900 },
    { icon: Bot, label: 'Classify & extract', meta: 'LangGraph · intent · key details', ms: 1300 },
    { icon: Database, label: 'Check CRM & policy', meta: 'MCP tools · RAG (pgvector)', ms: 1300 },
    {
        icon: UserCheck,
        label: 'Human approval',
        meta: 'Only if uncertain or sensitive',
        running: 'Waiting for approval…',
        ms: 1700,
    },
    { icon: Send, label: 'Ticket, update & reply', meta: 'Every step logged to the dashboard', ms: 1000 },
]
// How long the finished run stays on screen before it starts again.
const HOLD_DONE_MS = 2600
const TICK_MS = 100
const TOTAL_MS = steps.reduce((sum, s) => sum + s.ms, 0)

const PipelineCard = () => {
    const reduce = useReducedMotion()
    const ref = useRef(null)
    // Pause the demo while it's off screen.
    const inView = useInView(ref, { margin: '-10% 0px' })
    // With reduced motion, show the finished run instead of animating it.
    const [active, setActive] = useState(reduce ? steps.length : 0)
    const [elapsed, setElapsed] = useState(reduce ? TOTAL_MS : 0)
    const done = active === steps.length

    // Step through the run, hold on "done", then start over.
    useEffect(() => {
        if (reduce || !inView) return
        const id = setTimeout(
            () => {
                setActive((a) => (a + 1) % (steps.length + 1))
                if (done) setElapsed(0)
            },
            done ? HOLD_DONE_MS : steps[active].ms
        )
        return () => clearTimeout(id)
    }, [active, done, inView, reduce])

    // Run timer: counts up while steps are running, freezes once the run is done.
    useEffect(() => {
        if (reduce || !inView || done) return
        const id = setInterval(() => setElapsed((e) => e + TICK_MS), TICK_MS)
        return () => clearInterval(id)
    }, [done, inView, reduce])

    const progress = active / steps.length
    const seconds = (elapsed / 1000).toFixed(1)

    return (
        <div
            ref={ref}
            className='beam-border relative w-full max-w-md rounded-2xl border border-line bg-surface/80 shadow-2xl shadow-black/50 backdrop-blur'
        >
            <div className='flex items-center gap-2 border-b border-line px-4 py-3'>
                <span className='size-2.5 rounded-full bg-[#ff5f57]/80' />
                <span className='size-2.5 rounded-full bg-[#febc2e]/80' />
                <span className='size-2.5 rounded-full bg-[#28c840]/80' />
                <span className='ml-2 font-mono text-[13px] text-muted'>ai-business-workflow</span>
                <span className='ml-auto flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-xs text-emerald-300'>
                    <span className='size-1.5 animate-pulse rounded-full bg-emerald-400' /> live
                </span>
            </div>

            <ol className='relative space-y-3 p-5'>
                {/* Connector between the step icons; the lit part grows to the current step */}
                <span aria-hidden className='absolute top-10 bottom-10 left-[50px] w-0.5 -translate-x-1/2 bg-line'>
                    <span
                        className='absolute inset-0 origin-top bg-linear-to-b from-accent-soft via-accent to-violet-400 transition-transform duration-700 ease-out'
                        style={{ transform: `scaleY(${Math.min(active, steps.length - 1) / (steps.length - 1)})` }}
                    />
                </span>
                {steps.map(({ icon: Icon, label, meta, running }, i) => {
                    const isActive = i === active
                    const isDone = i < active
                    return (
                        <li
                            key={label}
                            className={`relative flex items-center gap-4 overflow-hidden rounded-xl border px-3 py-3 transition-all duration-500 ${
                                isActive
                                    ? 'border-accent/50 bg-accent/10 shadow-[0_0_24px_rgb(99_102_241/0.18)]'
                                    : 'border-line bg-white/[0.02]'
                            }`}
                        >
                            {isActive && (
                                <span
                                    aria-hidden
                                    className='pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 animate-[shimmer_1.8s_ease-in-out_infinite] bg-linear-to-r from-transparent via-white/[0.07] to-transparent'
                                />
                            )}
                            <span
                                className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-lg border transition-colors duration-500 ${
                                    isActive
                                        ? 'border-accent bg-accent text-white'
                                        : isDone
                                          ? 'border-accent/40 bg-surface-2 text-accent-soft'
                                          : 'border-line bg-surface-2 text-subtle'
                                }`}
                            >
                                {isActive && (
                                    <span aria-hidden className='absolute inset-0 animate-ping rounded-lg ring-2 ring-accent/50' />
                                )}
                                <Icon size={17} />
                            </span>
                            <div className='min-w-0 flex-1'>
                                <p
                                    className={`text-[15px] font-medium transition-colors duration-500 ${
                                        isActive || isDone ? 'text-fg' : 'text-muted'
                                    }`}
                                >
                                    {label}
                                </p>
                                <p className={`truncate text-[13px] ${isActive ? 'text-accent-soft' : 'text-subtle'}`}>
                                    {isActive && running ? running : meta}
                                </p>
                            </div>
                            {isActive && <Loader2 size={17} className='shrink-0 animate-spin text-accent-soft' />}
                            {isDone && <CheckCircle2 size={17} className='shrink-0 text-emerald-400' />}
                        </li>
                    )
                })}
            </ol>

            <div className='relative border-t border-line px-5 py-3'>
                {/* Run progress along the top edge of the footer */}
                <span aria-hidden className='absolute inset-x-0 -top-px h-px overflow-hidden'>
                    <span
                        className={`absolute inset-0 origin-left transition-[transform,background-color] duration-700 ease-out ${
                            done ? 'bg-emerald-400' : 'bg-accent-soft'
                        }`}
                        style={{ transform: `scaleX(${progress})` }}
                    />
                </span>
                <div className='flex items-center justify-between font-mono text-[13px]'>
                    <a
                        href='#projects'
                        onClick={(e) => {
                            e.preventDefault()
                            scrollToId('projects')
                        }}
                        className='group -my-2 inline-flex items-center gap-1.5 py-2 pr-2 text-muted transition-colors hover:text-accent-soft'
                    >
                        view project
                        <ArrowRight size={14} className='transition-transform group-hover:translate-x-0.5' />
                    </a>
                    <span className={`transition-colors duration-300 ${done ? 'text-emerald-400' : 'text-subtle'}`}>
                        {done ? `✓ completed in ${seconds}s` : `step ${active + 1}/${steps.length} · ${seconds}s`}
                    </span>
                </div>
            </div>
        </div>
    )
}

const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.08 * i, ease: [0.21, 0.47, 0.32, 0.98] } }),
}

const Hero = () => (
    <section id='home' className='relative overflow-hidden'>
        <div className='bg-grid pointer-events-none absolute inset-0' aria-hidden />
        <div
            className='pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]'
            aria-hidden
        />

        <div className='relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 pt-28 pb-14 sm:px-6 md:pt-32 lg:grid-cols-[1.15fr_1fr] lg:pb-20'>
            <motion.div initial='hidden' animate='show'>
                <motion.div variants={fadeUp} custom={0} className='mb-7 flex flex-col items-start gap-3'>
                    <span className='relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] py-1.5 pr-4 pl-3 text-sm font-medium text-emerald-200 shadow-[0_0_24px_rgb(52_211_153/0.15)] sm:text-[15px]'>
                        <span className='relative flex size-2.5'>
                            <span className='absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60' />
                            <span className='relative inline-flex size-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgb(52_211_153/0.9)]' />
                        </span>
                        Open to new opportunities
                        <span
                            aria-hidden
                            className='pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 animate-shimmer bg-linear-to-r from-transparent via-white/20 to-transparent'
                        />
                    </span>
                    {/* One line from sm up; on phones the availability drops below, aligned with the city */}
                    <p className='flex flex-wrap items-center gap-x-2 gap-y-1 pl-1 text-sm text-muted sm:text-[15px]'>
                        <MapPin size={16} className='text-accent-soft' />
                        <span>{profile.city}</span>
                        <span className='hidden text-white/25 sm:inline'>·</span>
                        <span className='basis-full pl-6 text-subtle sm:basis-auto sm:pl-0'>{profile.availability}</span>
                    </p>
                </motion.div>

                <motion.p
                    variants={fadeUp}
                    custom={1}
                    className='mb-5 flex items-center gap-3 font-display text-lg font-medium tracking-tight sm:text-xl'
                >
                    <span aria-hidden className='h-px w-8 bg-linear-to-r from-transparent to-accent-soft sm:w-10' />
                    <span className='bg-linear-to-r from-fg via-accent-soft to-violet-300 bg-clip-text text-transparent'>
                        {profile.role.split(' & ').map((part, i) => (
                            <React.Fragment key={part}>
                                {i > 0 && <span className='px-1.5 font-serif text-[1.2em] font-normal italic'>&amp;</span>}
                                {part}
                            </React.Fragment>
                        ))}
                    </span>
                </motion.p>

                <motion.h1
                    variants={fadeUp}
                    custom={2}
                    className='text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-fg sm:text-6xl lg:text-5xl xl:text-[3.375rem]'
                >
                    I build software and <span className='whitespace-nowrap'>AI-powered</span> systems{' '}
                    <span className='bg-linear-to-r from-accent-soft via-violet-300 to-fuchsia-300 bg-clip-text pr-1.5 font-serif text-[1.1em] font-normal tracking-normal text-transparent italic'>
                        that actually ship.
                    </span>
                </motion.h1>

                <motion.p variants={fadeUp} custom={3} className='mt-6 max-w-xl text-lg leading-relaxed text-muted'>
                    Computer Science graduate and software developer specialising in full-stack engineering and
                    AI-powered systems. I design, build, test and deploy scalable web applications, LLM-powered agents
                    and intelligent automation workflows, backed by six months of professional full-stack experience
                    delivering client projects.
                </motion.p>

                <motion.div variants={fadeUp} custom={4} className='mt-10 flex flex-wrap items-center gap-3'>
                    <a
                        href='#projects'
                        onClick={(e) => {
                            e.preventDefault()
                            scrollToId('projects')
                        }}
                        className={buttonClass('primary', 'md', true)}
                    >
                        View my work
                        <ButtonIcon icon={ArrowRight} />
                    </a>
                    {profile.cvUrl ? (
                        <a
                            href={profile.cvUrl}
                            download
                            className={buttonClass('ghost', 'md', true)}
                        >
                            Download CV
                            <ButtonIcon icon={Download} direction='down' variant='ghost' />
                        </a>
                    ) : (
                        <a
                            href='#contact'
                            onClick={(e) => {
                                e.preventDefault()
                                scrollToId('contact')
                            }}
                            className={buttonClass('ghost', 'md', true)}
                        >
                            Get in touch
                            <ButtonIcon icon={ArrowRight} variant='ghost' />
                        </a>
                    )}
                    <SocialLinks className='sm:ml-2' />
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                className='flex justify-center lg:justify-end'
            >
                <PipelineCard />
            </motion.div>
        </div>
    </section>
)

export default Hero
