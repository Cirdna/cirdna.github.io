// Fades in `.reveal` elements as they scroll into view, and adds a border to
// the header once the page is scrolled. Runs after every page navigation.
export default defineNuxtPlugin((nuxtApp) => {
	let io: IntersectionObserver | null = null

	const observe = () => {
		const items = document.querySelectorAll<HTMLElement>('.reveal:not(.in)')
		if (!('IntersectionObserver' in window)) {
			items.forEach((el) => el.classList.add('in'))
			return
		}
		io ??= new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (e.isIntersecting) {
						e.target.classList.add('in')
						io?.unobserve(e.target)
					}
				}
			},
			{ rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
		)
		items.forEach((el) => io!.observe(el))
	}

	nuxtApp.hook('page:finish', () => requestAnimationFrame(observe))
	nuxtApp.hook('app:mounted', () => requestAnimationFrame(observe))

	const onScroll = () => document.querySelector('.site-header')?.classList.toggle('scrolled', window.scrollY > 8)
	window.addEventListener('scroll', onScroll, { passive: true })
})
