<script setup lang="ts">
import { inProgress, hackathons, completed } from '~/data/projects'

// Keep the old .html URLs working
definePageMeta({ alias: ['/portfolio.html'] })

useSeoMeta({
	title: 'Portfolio | Andric Ang',
	description: 'Projects by Andric Ang: AI agents, NLP, computer vision, reinforcement learning, data pipelines and analytics.',
	ogTitle: 'Portfolio | Andric Ang',
	ogUrl: 'https://cirdna.github.io/portfolio',
})
</script>

<template>
	<section class="page-hero">
		<div class="container">
			<p class="eyebrow reveal">Portfolio</p>
			<h1 class="reveal">Things I've <span class="accent">built.</span></h1>
			<p class="reveal">
				What I'm building now, and what I've shipped before. Work from my internships is on the
				<NuxtLink class="inline-link" to="/about#experience">About page</NuxtLink>.
			</p>
		</div>
	</section>

	<section class="section" style="padding-top: 24px">
		<div class="container">
			<p class="eyebrow reveal">Now</p>
			<h2 class="section-title reveal">In progress</h2>
			<p class="section-lead reveal">Ongoing work. These aren't finished yet.</p>
			<div class="grid grid-2">
				<ProjectCard v-for="p in inProgress" :key="p.title" :project="p" />
			</div>
		</div>
	</section>

	<section class="section section-paper">
		<div class="container">
			<p class="eyebrow reveal">Hackathons</p>
			<h2 class="section-title reveal">Built under pressure</h2>
			<p class="section-lead reveal">Team builds from hackathons and AI competitions.</p>
			<div class="grid grid-3">
				<ProjectCard v-for="(p, i) in hackathons" :key="p.title" :project="p" :delay="i * 0.08" />
			</div>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<p class="eyebrow reveal">Completed</p>
			<h2 class="section-title reveal">Past projects</h2>
			<p class="section-lead reveal">Web apps, ML, data engineering and analytics projects.</p>
			<div class="grid grid-3">
				<ProjectCard v-for="(p, i) in completed" :key="p.title" :project="p" :delay="(i % 3) * 0.08" />
			</div>
		</div>
	</section>
</template>
