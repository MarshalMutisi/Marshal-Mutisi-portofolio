import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navLinks, profile } from '../data'
import { SocialLinks, ButtonIcon } from './ui'
import { getLenis, scrollToId } from '../lib/lenis'

const sectionIds = ['home', ...navLinks.map((l) => l.id)]
// On desktop the "Let's talk" button stands in for Contact, so it is left out of the inline links.
const desktopLinks = navLinks.filter((l) => l.id !== 'contact')

// Past this scroll position the bar turns into the compact floating pill.
const COMPACT_AFTER = 40
// Bar width (px) at the top of the page and once compact.
const FULL_WIDTH = 1152
const COMPACT_WIDTH = 820

// The last section whose top has scrolled past the middle of the viewport.
const sectionAtMiddle = () => {
    const middle = window.innerHeight / 2
    let current = sectionIds[0]
    for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= middle) current = id
    }
    return current
}

const Navbar = () => {
    const [open, setOpen] = useState(false)
    const [compact, setCompact] = useState(false)
    const [active, setActive] = useState(null)
    const [hovered, setHovered] = useState(null)
    // Set during a click-triggered scroll so the indicator jumps straight to the
    // clicked section instead of stepping through every section on the way.
    const lockRef = useRef(false)
    const toggleRef = useRef(null)
    const { scrollY, scrollYProgress } = useScroll()

    // Pick up the position on load (e.g. after a refresh partway down the page).
    useEffect(() => {
        setCompact(window.scrollY > COMPACT_AFTER)
        setActive(sectionAtMiddle())
    }, [])

    useMotionValueEvent(scrollY, 'change', (y) => {
        setCompact(y > COMPACT_AFTER)
        if (!lockRef.current) setActive(sectionAtMiddle())
    })

    // Lock page scroll while the mobile menu is open; Escape closes it.
    useEffect(() => {
        const lenis = getLenis()
        if (!open) {
            lenis?.start()
            document.body.style.overflow = ''
            return
        }
        lenis?.stop()
        document.body.style.overflow = 'hidden'

        const onKey = (e) => {
            if (e.key !== 'Escape') return
            setOpen(false)
            toggleRef.current?.focus()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open])

    // The menu is hidden from md up, so close it if the screen grows past that
    // (e.g. a tablet rotated to landscape); otherwise the page stays scroll-locked.
    useEffect(() => {
        const mq = window.matchMedia('(min-width: 768px)')
        const onChange = (e) => e.matches && setOpen(false)
        mq.addEventListener('change', onChange)
        return () => mq.removeEventListener('change', onChange)
    }, [])

    const go = (e, id) => {
        e.preventDefault()
        setOpen(false)
        setActive(id)
        lockRef.current = true
        scrollToId(id, () => {
            lockRef.current = false
            // Re-sync in case the user stopped the scroll before it arrived.
            setActive(sectionAtMiddle())
        })
    }

    const skipToContent = (e) => {
        e.preventDefault()
        document.getElementById('main')?.focus()
    }

    const solid = compact || open
    // The highlight sits on the hovered link, and falls back to the current section.
    const highlighted = hovered ?? active

    return (
        <header className='pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4'>
            <a
                href='#main'
                onClick={skipToContent}
                className='pointer-events-auto sr-only rounded-lg bg-fg text-sm font-medium text-bg shadow-lg focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-3.5 focus:py-2'
            >
                Skip to content
            </a>

            <AnimatePresence>
                {open && (
                    <motion.div
                        key='backdrop'
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(false)}
                        className='pointer-events-auto fixed inset-0 -z-10 bg-black/60 backdrop-blur-sm md:hidden'
                    />
                )}
            </AnimatePresence>

            <motion.nav
                aria-label='Main'
                initial={false}
                animate={{ maxWidth: compact ? COMPACT_WIDTH : FULL_WIDTH, y: compact ? 6 : 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 32 }}
                className={`pointer-events-auto relative mx-auto flex h-14 items-center justify-between rounded-full border pr-2 pl-3 transition-[background-color,border-color,box-shadow] duration-300 sm:pl-4 md:grid md:grid-cols-[1fr_auto_1fr] ${
                    solid
                        ? 'border-white/10 bg-zinc-950/70 shadow-[0_10px_40px_rgb(0_0_0/0.5),inset_0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-xl'
                        : 'border-transparent'
                }`}
            >
                <a
                    href='#home'
                    onClick={(e) => go(e, 'home')}
                    aria-label={`${profile.name}, back to top`}
                    className='group flex items-center gap-2.5 justify-self-start'
                >
                    <span className='grid size-8 place-items-center rounded-lg bg-linear-to-br from-accent to-violet-500 font-mono text-sm font-semibold text-white shadow-md shadow-accent/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105'>
                        MM
                    </span>
                    <span className='font-display text-[17px] font-semibold tracking-tight text-fg'>{profile.name}</span>
                </a>

                <ul className='hidden items-center md:flex' onMouseLeave={() => setHovered(null)}>
                    {desktopLinks.map((link) => {
                        const isActive = active === link.id
                        return (
                            <li key={link.id} className='relative'>
                                <a
                                    href={`#${link.id}`}
                                    onClick={(e) => go(e, link.id)}
                                    onMouseEnter={() => setHovered(link.id)}
                                    onFocus={() => setHovered(link.id)}
                                    onBlur={() => setHovered(null)}
                                    aria-current={isActive ? 'true' : undefined}
                                    className={`relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                                        isActive || hovered === link.id ? 'text-fg' : 'text-muted'
                                    }`}
                                >
                                    {link.title}
                                </a>
                                {highlighted === link.id && (
                                    <motion.span
                                        layoutId='nav-highlight'
                                        className='absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-white/[0.06] ring-inset'
                                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                                    />
                                )}
                                {/* Glowing dot keeps marking the current section while the highlight follows the mouse */}
                                {isActive && (
                                    <motion.span
                                        layoutId='nav-dot'
                                        aria-hidden
                                        className='absolute inset-x-0 -bottom-1.5 mx-auto size-1 rounded-full bg-accent-soft shadow-[0_0_8px_2px_rgb(165_180_252/0.7)]'
                                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                                    />
                                )}
                            </li>
                        )
                    })}
                </ul>

                <a
                    href='#contact'
                    onClick={(e) => go(e, 'contact')}
                    aria-current={active === 'contact' ? 'true' : undefined}
                    className={`shine group/btn hidden items-center gap-2 justify-self-end rounded-full bg-fg py-1 pr-1 pl-4 text-sm font-medium text-bg ring-offset-2 ring-offset-zinc-950 transition-shadow duration-300 hover:shadow-[0_0_28px_rgb(165_180_252/0.45)] md:inline-flex ${
                        active === 'contact' ? 'ring-2 ring-accent-soft/70' : ''
                    }`}
                >
                    Let's talk
                    <ButtonIcon icon={ArrowUpRight} direction='up-right' variant='light' size='sm' />
                </a>

                <button
                    ref={toggleRef}
                    onClick={() => setOpen(!open)}
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                    aria-controls='mobile-menu'
                    className='grid size-10 place-items-center rounded-full border border-line text-fg transition-colors hover:bg-white/[0.06] md:hidden'
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>

                {/* Reading progress along the bottom edge of the compact bar */}
                <motion.span
                    aria-hidden
                    style={{ scaleX: scrollYProgress }}
                    className={`absolute inset-x-8 -bottom-px h-px origin-left bg-linear-to-r from-accent via-violet-400 to-fuchsia-400 transition-opacity duration-300 ${
                        solid ? 'opacity-100' : 'opacity-0'
                    }`}
                />
            </motion.nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        key='menu'
                        id='mobile-menu'
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className='pointer-events-auto mx-auto mt-2 max-w-6xl origin-top rounded-3xl border border-white/10 bg-zinc-950/90 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl md:hidden'
                    >
                        <ul className='flex flex-col'>
                            {navLinks.map((link, i) => (
                                <motion.li
                                    key={link.id}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.04 * i }}
                                >
                                    <a
                                        href={`#${link.id}`}
                                        onClick={(e) => go(e, link.id)}
                                        aria-current={active === link.id ? 'true' : undefined}
                                        className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-xl font-medium tracking-tight transition-colors ${
                                            active === link.id ? 'bg-white/[0.06] text-fg' : 'text-muted hover:bg-white/[0.04] hover:text-fg'
                                        }`}
                                    >
                                        <span className='flex items-center gap-3'>
                                            {link.title}
                                            {active === link.id && (
                                                <span className='size-1.5 rounded-full bg-accent-soft shadow-[0_0_8px_2px_rgb(165_180_252/0.7)]' />
                                            )}
                                        </span>
                                        <span className='font-mono text-xs text-subtle'>0{i + 1}</span>
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                        <div className='mt-2 flex items-center justify-between border-t border-line px-1 pt-3'>
                            <SocialLinks />
                            <a
                                href='#contact'
                                onClick={(e) => go(e, 'contact')}
                                className='shine group/btn inline-flex items-center gap-2 rounded-full bg-fg py-1.5 pr-1.5 pl-4 text-sm font-medium text-bg'
                            >
                                Let's talk
                                <ButtonIcon icon={ArrowUpRight} direction='up-right' variant='light' size='sm' />
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}

export default Navbar
