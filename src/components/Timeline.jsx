import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'

// How far below an entry's top its dot sits (half the 40px dot wrapper).
const DOT_CENTER = 20

// Vertical timeline adapted from Aceternity UI's Timeline. Each entry's label sticks
// while you read it, and a glowing beam fills the line as you scroll, lighting each
// entry's dot as the beam's tip (which tracks the middle of the screen) reaches it.
export const Timeline = ({ entries }) => {
    const containerRef = useRef(null)
    const entryRefs = useRef([])
    const layout = useRef({ height: 0, offsets: [] })
    const [reached, setReached] = useState(0)

    const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start center', 'end center'] })
    const tipTop = useTransform(scrollYProgress, (p) => `${p * 100}%`)
    const tipOpacity = useTransform(scrollYProgress, [0, 0.02, 0.98, 1], [0, 1, 1, 0])

    const updateReached = (progress) => {
        const { height, offsets } = layout.current
        const tip = progress * height
        setReached(offsets.filter((top) => tip >= top + DOT_CENTER).length)
    }

    useMotionValueEvent(scrollYProgress, 'change', updateReached)

    // Re-measure whenever the content changes size (fonts loading, images, resizing).
    useEffect(() => {
        const el = containerRef.current
        if (!el) return
        const measure = () => {
            layout.current = {
                height: el.offsetHeight,
                offsets: entryRefs.current.map((entry) => entry?.offsetTop ?? 0),
            }
            updateReached(scrollYProgress.get())
        }
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(el)
        return () => observer.disconnect()
    }, [entries.length])

    return (
        <div ref={containerRef} className='relative'>
            {entries.map((entry, i) => {
                const lit = i < reached
                return (
                    <div
                        key={entry.label}
                        ref={(el) => (entryRefs.current[i] = el)}
                        className='relative flex gap-4 pb-10 last:pb-0 sm:gap-6 md:pb-12'
                    >
                        <div className='sticky top-28 z-10 flex shrink-0 items-center gap-5 self-start md:w-44'>
                            <span className='grid size-10 place-items-center rounded-full bg-bg' aria-hidden>
                                <span
                                    className={`size-3.5 rounded-full border transition-all duration-500 ${
                                        lit
                                            ? 'border-accent-soft bg-accent-soft shadow-[0_0_12px_3px_rgb(165_180_252/0.6)]'
                                            : 'border-white/20 bg-surface-2'
                                    }`}
                                />
                            </span>
                            <span
                                className={`hidden font-display text-5xl font-semibold tracking-tight transition-colors duration-500 md:block ${
                                    lit ? 'text-fg' : 'text-white/15'
                                }`}
                            >
                                {entry.label}
                            </span>
                        </div>

                        <div className='min-w-0 flex-1'>
                            <p
                                className={`mb-4 font-display text-3xl font-semibold tracking-tight transition-colors duration-500 md:hidden ${
                                    lit ? 'text-fg' : 'text-white/25'
                                }`}
                            >
                                {entry.label}
                            </p>
                            {entry.content}
                        </div>
                    </div>
                )
            })}

            {/* The line, and the beam that fills it as you scroll */}
            <div
                aria-hidden
                className='absolute top-0 bottom-0 left-[19px] w-[2px] overflow-hidden bg-white/10 [mask-image:linear-gradient(to_bottom,transparent,#000_3%,#000_97%,transparent)]'
            >
                <motion.div
                    style={{ scaleY: scrollYProgress }}
                    className='absolute inset-0 origin-top rounded-full bg-linear-to-b from-transparent via-accent to-fuchsia-400'
                />
            </div>
            <motion.span
                aria-hidden
                style={{ top: tipTop, opacity: tipOpacity }}
                className='absolute left-5 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-200 shadow-[0_0_14px_5px_rgb(232_121_249/0.55)]'
            />
        </div>
    )
}
