<script setup lang="ts">
import { links } from '~/data/site'

const open = ref(false)
const route = useRoute()
watch(() => route.path, () => (open.value = false))

const nav = [
	{ to: '/', label: 'Home' },
	{ to: '/about', label: 'About' },
	{ to: '/portfolio', label: 'Portfolio' },
]
</script>

<template>
	<header class="site-header">
		<div class="nav">
			<NuxtLink class="brand" to="/"><img src="/images/aa.png" alt="" width="26" height="26" />Andric Ang</NuxtLink>
			<button
				class="nav-toggle"
				type="button"
				aria-controls="nav-links"
				:aria-expanded="open ? 'true' : 'false'"
				aria-label="Toggle navigation"
				@click="open = !open"
			>
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
			</button>
			<nav aria-label="Main">
				<ul id="nav-links" class="nav-links" :class="{ open }">
					<li v-for="item in nav" :key="item.to">
						<NuxtLink :to="item.to" :aria-current="route.path.replace(/\.html$/, '') === item.to ? 'page' : undefined">{{ item.label }}</NuxtLink>
					</li>
					<li><a :href="links.github" target="_blank" rel="noopener noreferrer">GitHub</a></li>
					<li><a :href="links.resume" target="_blank" rel="noopener noreferrer">Resume</a></li>
				</ul>
			</nav>
		</div>
	</header>
</template>
