import { flushSync } from "react-dom"

type ViewTransition = {
  ready: Promise<void>
  finished: Promise<void>
  skipTransition?: () => void
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => ViewTransition
}

let activeTransition: ViewTransition | null = null

const disableCssTransitions = () => {
  const style = document.createElement("style")
  style.textContent =
    "*, *::before, *::after { transition: none !important; }"
  document.head.appendChild(style)

  return () => {
    // Force style recalc before removing so elements capture their final theme colors cleanly.
    window.getComputedStyle(document.documentElement)
    style.remove()
  }
}

/**
 * Circular reveal theme transition using the View Transitions API.
 */
export const toggleThemeWithTransition = (
  newTheme: string,
  setTheme: (theme: string) => void,
  event?: React.MouseEvent<HTMLElement> | MouseEvent
) => {
  const doc = document as ViewTransitionDocument
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches

  if (!doc.startViewTransition || prefersReducedMotion) {
    setTheme(newTheme)
    return
  }

  let x = window.innerWidth / 2
  let y = window.innerHeight / 2

  if (event) {
    const hasPointerCoords =
      typeof event.clientX === "number" &&
      typeof event.clientY === "number" &&
      (event.clientX !== 0 || event.clientY !== 0)
    if (hasPointerCoords) {
      x = event.clientX
      y = event.clientY
    } else if ("currentTarget" in event && event.currentTarget instanceof Element) {
      const rect = event.currentTarget.getBoundingClientRect()
      x = rect.left + rect.width / 2
      y = rect.top + rect.height / 2
    }
  }

  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  )

  activeTransition?.skipTransition?.()

  let restoreTransitions: (() => void) | null = null

  const transition = doc.startViewTransition(() => {
    restoreTransitions = disableCssTransitions()
    // next-themes applies .dark in useEffect (post-paint), so sync the class immediately for the new snapshot.
    document.documentElement.classList.remove("light", "dark")
    document.documentElement.classList.add(newTheme)
    flushSync(() => {
      setTheme(newTheme)
    })
  })

  activeTransition = transition

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 750,
          easing: "cubic-bezier(0.42, 0, 0.18, 1)",
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        }
      )
    })
    .catch(() => {
      // Ignore AbortError when rapid clicks supersede an active view transition.
    })

  transition.finished
    .catch(() => {})
    .finally(() => {
      if (activeTransition === transition) {
        activeTransition = null
      }
      restoreTransitions?.()
      restoreTransitions = null
    })
}
