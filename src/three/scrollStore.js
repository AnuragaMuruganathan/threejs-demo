// Minimal shared store so GSAP ScrollTrigger (DOM clock) and the R3F render
// loop (rAF clock) can communicate without React re-renders.
export const scrollState = {
  progress: 0, // 0..1 across the whole page
  velocity: 0,
  pointer: { x: 0, y: 0 }, // normalized -1..1, for parallax
}

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      scrollState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      scrollState.pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    },
    { passive: true }
  )
}
