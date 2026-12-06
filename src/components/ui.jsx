import React from 'react'
import { motion } from 'framer-motion'
import { SiGithub, SiLinkedin } from 'react-icons/si'
import { Mail } from 'lucide-react'
import { profile } from '../data'

const EASE = [0.21, 0.47, 0.32, 0.98]

export const Reveal = ({ children, delay = 0, y = 14, className }) => (
    <motion.div
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, delay, ease: EASE }}
        className={className}
    >
        {children}
    </motion.div>
)

// Card wrapper that feeds the cursor position to the .spotlight CSS effect.
export const Spotlight = ({ as: Tag = 'div', className = '', children, ...props }) => {
    const onMouseMove = (e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    return (
        <Tag onMouseMove={onMouseMove} className={`spotlight ${className}`} {...props}>
            {children}
        </Tag>
    )
}

export const Section = ({ id, children, divider = true, className = '' }) => (
    <section id={id} className={`scroll-mt-16 ${className}`}>
        {divider && (
            <div
                aria-hidden
                className='mx-auto h-px max-w-6xl bg-linear-to-r from-transparent via-white/25 to-transparent'
            />
        )}
        <div className='mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14'>{children}</div>
    </section>
)

// eyebrow is "01 · About": the number is drawn large with a gradient, then a line, then the label.
export const SectionHeading = ({ eyebrow, title, description }) => {
    const [num, label] = eyebrow.includes(' · ') ? eyebrow.split(' · ') : [null, eyebrow]
    return (
        <Reveal className='mb-8 max-w-2xl sm:mb-10'>
            <p className='mb-4 flex items-center gap-3'>
                {num && (
                    <span className='bg-linear-to-br from-accent-soft via-violet-300 to-fuchsia-300 bg-clip-text font-display text-3xl leading-none font-semibold tracking-tight text-transparent'>
                        {num}
                    </span>
                )}
                <span aria-hidden className='h-px w-10 bg-linear-to-r from-accent-soft/80 to-transparent sm:w-14' />
                <span className='font-mono text-[13px] tracking-[0.25em] text-muted uppercase'>{label}</span>
            </p>
            <h2 className='text-3xl font-semibold tracking-tight text-fg sm:text-4xl'>{title}</h2>
            {description && <p className='mt-4 text-base leading-relaxed text-muted sm:text-lg'>{description}</p>}
        </Reveal>
    )
}

// Shared button styles. Use on <a> or <button>: className={buttonClass('primary')}.
//   primary: indigo-to-violet gradient with a glow (main call to action)
//   light:   white (secondary actions on dark cards, matches the navbar button)
//   ghost:   glassy outline
// All variants lift slightly on hover; primary and light also get the light sweep (.shine).
const BUTTON_BASE =
    'group/btn inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60'
const BUTTON_VARIANTS = {
    primary:
        'shine border border-white/10 bg-linear-to-b from-indigo-500 to-violet-600 text-white shadow-[0_8px_24px_-8px_rgb(99_102_241/0.7),inset_0_1px_0_rgb(255_255_255/0.25)] hover:shadow-[0_12px_32px_-8px_rgb(139_92_246/0.85),inset_0_1px_0_rgb(255_255_255/0.3)]',
    light: 'shine border border-transparent bg-fg text-bg hover:shadow-[0_0_24px_rgb(165_180_252/0.4)]',
    ghost: 'border border-white/15 bg-white/[0.04] text-fg backdrop-blur hover:border-white/30 hover:bg-white/[0.08]',
}
const BUTTON_SIZES = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-[15px]',
}
// Tighter right padding so a <ButtonIcon> circle sits snugly at the end of the button.
const BUTTON_SIZES_WITH_ICON = {
    sm: 'py-1 pr-1 pl-4 text-sm',
    md: 'py-1.5 pr-1.5 pl-6 text-[15px]',
}
export const buttonClass = (variant = 'primary', size = 'md', withIcon = false) =>
    `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${(withIcon ? BUTTON_SIZES_WITH_ICON : BUTTON_SIZES)[size]}`

// How the two copies of the icon move on hover: the visible one leaves in the
// icon's direction while a fresh one slides in from the opposite side.
const ICON_SLIDE = {
    right: { out: 'group-hover/btn:translate-x-[180%]', in: '-translate-x-[180%]' },
    'up-right': {
        out: 'group-hover/btn:translate-x-[180%] group-hover/btn:-translate-y-[180%]',
        in: '-translate-x-[180%] translate-y-[180%]',
    },
    down: { out: 'group-hover/btn:translate-y-[180%]', in: '-translate-y-[180%]' },
}
const ICON_TONE = {
    primary: 'bg-white/20 text-white ring-1 ring-white/25 ring-inset',
    light: 'bg-bg text-fg',
    ghost: 'bg-white/10 text-fg ring-1 ring-white/10 ring-inset',
}
const ICON_SIZE = { sm: 'size-7', md: 'size-9' }

// Icon in a small circle at the end of a button (use with buttonClass(..., true)).
export const ButtonIcon = ({ icon: Icon, direction = 'right', variant = 'primary', size = 'md' }) => {
    const slide = ICON_SLIDE[direction]
    const px = size === 'sm' ? 14 : 16
    return (
        <span
            aria-hidden
            className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full ${ICON_SIZE[size]} ${ICON_TONE[variant]}`}
        >
            <Icon size={px} className={`absolute transition-transform duration-300 ease-out ${slide.out}`} />
            <Icon
                size={px}
                className={`absolute transition-transform duration-300 ease-out group-hover/btn:translate-x-0 group-hover/btn:translate-y-0 ${slide.in}`}
            />
        </span>
    )
}

// `large` gives more readable tags where there's room (e.g. the experience timeline).
export const Tag = ({ children, large = false }) => (
    <span
        className={`rounded-md border border-line bg-white/[0.03] font-mono text-muted ${
            large ? 'px-2.5 py-1 text-xs sm:text-[13px]' : 'px-2 py-0.5 text-[11px]'
        }`}
    >
        {children}
    </span>
)

export const socials = [
    { label: 'GitHub', href: profile.github, icon: SiGithub },
    { label: 'LinkedIn', href: profile.linkedin, icon: SiLinkedin },
    { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
]

export const SocialLinks = ({ className = '', size = 18 }) => (
    <div className={`flex items-center gap-2 ${className}`}>
        {socials.map(({ label, href, icon: Icon }) => (
            <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel='noreferrer'
                aria-label={label}
                className='grid size-11 place-items-center rounded-full border border-white/12 bg-white/[0.03] text-muted transition-[background-color,border-color,color,translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-accent-soft/40 hover:bg-accent/10 hover:text-fg hover:shadow-[0_0_20px_rgb(99_102_241/0.3)]'
            >
                <Icon size={size} />
            </a>
        ))}
    </div>
)
