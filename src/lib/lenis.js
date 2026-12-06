import Lenis from 'lenis'

export const NAV_OFFSET = -72

let lenis = null

export const initLenis = () => {
    // Return undefined (not null): this is used directly as a useEffect cleanup.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    lenis = new Lenis({ anchors: { offset: NAV_OFFSET }, autoRaf: true })
    return () => {
        lenis?.destroy()
        lenis = null
    }
}

export const getLenis = () => lenis

// User input that cancels a smooth scroll midway (Lenis then never calls onComplete).
const INTERRUPTS = ['wheel', 'touchstart', 'pointerdown', 'keydown']

// Scrolls to a section. `onDone` runs exactly once: when the scroll finishes,
// when the user interrupts it, or after a safety timeout.
export const scrollToId = (id, onDone) => {
    const target = document.getElementById(id)
    if (!target) {
        onDone?.()
        return
    }

    // No Lenis means the visitor prefers reduced motion, so jump straight there.
    if (!lenis) {
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + NAV_OFFSET, behavior: 'auto' })
        // Let observers see the new position before reporting done.
        if (onDone) setTimeout(onDone, 150)
        return
    }

    let timer
    let finished = false
    const finish = () => {
        if (finished) return
        finished = true
        clearTimeout(timer)
        INTERRUPTS.forEach((type) => window.removeEventListener(type, finish))
        onDone?.()
    }
    if (onDone) {
        timer = setTimeout(finish, 2500)
        INTERRUPTS.forEach((type) => window.addEventListener(type, finish, { passive: true }))
    }

    lenis.start()
    lenis.scrollTo(target, { offset: NAV_OFFSET, onComplete: finish })
}
