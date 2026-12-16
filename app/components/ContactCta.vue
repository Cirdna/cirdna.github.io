<script setup lang="ts">
import { links } from '~/data/site'
</script>

<template>
	<section class="section">
		<div class="container">
			<div class="cta reveal">
				<p class="eyebrow" style="justify-content: center">Get in touch</p>
				<h2>Let's build something <span class="accent">useful</span>.</h2>
				<p>Open to internships in AI engineering, forward deployed engineering and data. Email or LinkedIn is the quickest way to reach me.</p>
				<div class="hero-actions">
					<a class="btn btn-primary" :href="`mailto:${links.email}`">Email me <span class="arrow">&rarr;</span></a>
					<a class="btn btn-ghost" :href="links.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
				</div>
			</div>
		</div>
	</section>
</template>
