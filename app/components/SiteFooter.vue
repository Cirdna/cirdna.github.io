<script setup lang="ts">
import { links } from '~/data/site'
const year = new Date().getFullYear()
</script>

<template>
	<footer class="site-footer">
		<div class="container footer-inner">
			<span>&copy; {{ year }} Andric Ang</span>
			<div class="footer-links">
				<a :href="`mailto:${links.email}`">{{ links.email }}</a>
				<a :href="links.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
				<a :href="links.github" target="_blank" rel="noopener noreferrer">GitHub</a>
				<a :href="links.resume" target="_blank" rel="noopener noreferrer">Resume</a>
			</div>
		</div>
	</footer>
</template>
