// Static site for GitHub Pages: `npm run build` writes plain HTML to .output/public
export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	ssr: true,
	devtools: { enabled: false },
	// Inline page data so no about/ folder sits beside about.html (GitHub Pages would redirect /about to it)
	experimental: { payloadExtraction: false },
	css: ['~/assets/css/site.css'],
	app: {
		head: {
			htmlAttrs: { lang: 'en' },
			meta: [
				{ charset: 'utf-8' },
				{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
				{ name: 'theme-color', content: '#08080d' },
				{ name: 'color-scheme', content: 'dark' },
				{ property: 'og:type', content: 'website' },
				{ property: 'og:image', content: 'https://cirdna.github.io/images/me-web.jpg' },
			],
			link: [
				{ rel: 'icon', type: 'image/png', href: '/images/aa.png' },
				{ rel: 'preconnect', href: 'https://fonts.googleapis.com' },
				{ rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
				{
					rel: 'stylesheet',
					href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700&family=Inter:wght@400;500;600&display=swap',
				},
			],
			// Lets the scroll-reveal styles apply only when JS runs
			script: [{ innerHTML: 'document.documentElement.classList.add("js")' }],
		},
	},
	nitro: {
		prerender: {
			// Write about.html rather than about/index.html so the old .html links keep working
			autoSubfolderIndex: false,
			routes: ['/', '/about', '/portfolio'],
		},
	},
})
