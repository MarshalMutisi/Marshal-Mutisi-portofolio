import React, { useEffect, useState } from 'react'
import { ArrowUpRight, Clock, FileText, MapPin } from 'lucide-react'
import { navLinks, profile } from '../data'
import { socials } from './ui'
import { scrollToId } from '../lib/lenis'

const formatTime = (timeZone) =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }).format(new Date())

// Current time in the given time zone, refreshed every 15 seconds.
const useLocalTime = (timeZone) => {
    const [time, setTime] = useState(() => formatTime(timeZone))
    useEffect(() => {
        const id = setInterval(() => setTime(formatTime(timeZone)), 15000)
        return () => clearInterval(id)
    }, [timeZone])
    return time
}

const ColumnTitle = ({ children }) => (
    <p className='font-mono text-xs tracking-[0.2em] text-subtle uppercase sm:text-[13px]'>{children}</p>
)

const linkClass = 'group inline-flex items-center gap-3 text-[15px] text-muted transition-colors hover:text-fg'

const Footer = () => {
    const time = useLocalTime(profile.timezone)

    return (
        <footer className='relative overflow-hidden border-t border-line'>
            <div
                aria-hidden
                className='pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-4xl bg-linear-to-r from-transparent via-accent-soft/60 to-transparent'
            />
            <div
                aria-hidden
                className='pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[800px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]'
            />

            <div className='relative mx-auto max-w-6xl px-4 pt-16 pb-2 sm:px-6'>
                <div className='grid gap-12 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr]'>
                    <div className='sm:col-span-2 md:col-span-1'>
                        <div className='flex items-center gap-3'>
                            <span className='grid size-10 place-items-center rounded-xl bg-linear-to-br from-accent to-violet-500 font-mono text-sm font-semibold text-white shadow-md shadow-accent/30'>
                                MM
                            </span>
                            <span className='font-display text-xl font-semibold tracking-tight text-fg'>{profile.name}</span>
                        </div>
                        <p className='mt-4 max-w-sm text-[15px] leading-relaxed text-muted'>
                            {profile.role}. Building software and AI-powered systems that actually ship.
                        </p>
                        <div className='mt-6 space-y-2.5 text-[15px]'>
                            <p className='flex items-center gap-2.5 text-emerald-200'>
                                <span className='relative flex size-2.5'>
                                    <span className='absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60' />
                                    <span className='relative inline-flex size-2.5 rounded-full bg-emerald-400' />
                                </span>
                                Open to new opportunities
                            </p>
                            <p className='flex flex-wrap items-center gap-x-2.5 gap-y-1 text-muted'>
                                <MapPin size={16} className='text-accent-soft' />
                                {profile.city}
                                <span className='text-white/25'>·</span>
                                <Clock size={15} className='text-accent-soft' />
                                <span>
                                    <time className='font-mono text-fg'>{time}</time> local time
                                </span>
                            </p>
                        </div>
                    </div>

                    <nav aria-label='Footer'>
                        <ColumnTitle>Navigate</ColumnTitle>
                        <ul className='mt-5 space-y-3'>
                            {navLinks.map((link, i) => (
                                <li key={link.id}>
                                    <a
                                        href={`#${link.id}`}
                                        onClick={(e) => {
                                            e.preventDefault()
                                            scrollToId(link.id)
                                        }}
                                        className={linkClass}
                                    >
                                        <span className='font-mono text-xs text-subtle transition-colors group-hover:text-accent-soft'>
                                            0{i + 1}
                                        </span>
                                        {link.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <ColumnTitle>Connect</ColumnTitle>
                        <ul className='mt-5 space-y-3'>
                            {socials.map(({ label, href, icon: Icon }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        target={href.startsWith('http') ? '_blank' : undefined}
                                        rel='noreferrer'
                                        className={linkClass}
                                    >
                                        <Icon size={16} className='text-subtle transition-colors group-hover:text-accent-soft' />
                                        {label}
                                        <ArrowUpRight
                                            size={14}
                                            className='-translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100'
                                        />
                                    </a>
                                </li>
                            ))}
                            {profile.cvUrl && (
                                <li>
                                    <a href={profile.cvUrl} download className={linkClass}>
                                        <FileText size={16} className='text-subtle transition-colors group-hover:text-accent-soft' />
                                        Download CV
                                    </a>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>

                <div className='mt-14 flex flex-col gap-2 border-t border-line py-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between'>
                    <p>
                        © {new Date().getFullYear()} {profile.name}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
