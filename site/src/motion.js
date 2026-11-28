export function initSignalMotion(root = document) {
  const stickyCta = root.querySelector('.mobile-sticky-cta')
  const primaryCta = root.querySelector('main .hero .btn-primary')

  if (stickyCta && primaryCta && 'IntersectionObserver' in window) {
    const stickyObserver = new IntersectionObserver(([entry]) => {
      stickyCta.classList.toggle('is-available', !entry.isIntersecting)
    })
    stickyObserver.observe(primaryCta)
  } else if (stickyCta) {
    stickyCta.classList.add('is-available')
  }

  const elements = [...root.querySelectorAll('[data-motion="reveal"]')]
  if (!elements.length) return

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-signal-visible'))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-signal-visible')
        observer.unobserve(entry.target)
      })
    },
    { threshold: 0.14 }
  )

  elements.forEach((element) => observer.observe(element))
}
