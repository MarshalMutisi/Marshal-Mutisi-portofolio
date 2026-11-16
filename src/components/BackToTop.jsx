import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { scrollToId } from '../lib/lenis'

// Floating back-to-top button whose ring fills as the page is scrolled.
const BackToTop = () => {
    const { scrollYProgress } = useScroll()
    const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })
    const [visible, setVisible] = useState(false)

    useEffect(() => scrollYProgress.on('change', (v) => setVisible(v > 0.1)), [scrollYProgress])

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    key='back-to-top'
                    onClick={() => scrollToId('home')}
                    aria-label='Back to top'
                    initial={{ opacity: 0, scale: 0.6, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.6, y: 16 }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    className='group fixed right-4 bottom-4 z-40 grid size-13 place-items-center rounded-full bg-accent text-white shadow-[0_8px_28px_rgb(99_102_241/0.55)] ring-1 ring-white/20 transition-[background-color,box-shadow] duration-300 hover:bg-indigo-500 hover:shadow-[0_10px_40px_rgb(129_140_248/0.8)] sm:right-8 sm:bottom-8 sm:size-15'
                >
                    <svg className='absolute inset-0 size-full -rotate-90' viewBox='0 0 56 56' aria-hidden>
                        <circle cx='28' cy='28' r='24' fill='none' stroke='rgb(255 255 255 / 0.25)' strokeWidth='2.5' />
                        <motion.circle
                            cx='28'
                            cy='28'
                            r='24'
                            fill='none'
                            stroke='#ffffff'
                            strokeWidth='3'
                            strokeLinecap='round'
                            style={{ pathLength: progress }}
                        />
                    </svg>

                    {/* On hover the arrow shoots up and a fresh one slides in from below */}
                    <span className='relative block size-6 overflow-hidden'>
                        <ArrowUp
                            size={24}
                            strokeWidth={2.5}
                            className='absolute inset-0 transition-transform duration-300 ease-out group-hover:-translate-y-7'
                        />
                        <ArrowUp
                            size={24}
                            strokeWidth={2.5}
                            className='absolute inset-0 translate-y-7 transition-transform duration-300 ease-out group-hover:translate-y-0'
                        />
                    </span>
                </motion.button>
            )}
        </AnimatePresence>
    )
}

export default BackToTop
