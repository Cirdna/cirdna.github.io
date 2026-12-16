<script setup lang="ts">
import { links } from '~/data/site'
import { roles, internshipNames } from '~/data/experience'
import { completed } from '~/data/projects'
import { testimonial } from '~/data/testimonials'

// Keep the old .html URLs working
definePageMeta({ alias: ['/index.html'] })

useSeoMeta({
	title: 'Andric Ang | Aspiring Forward Deployed AI Engineer',
	description: 'Andric Ang: SMU Information Systems student and aspiring Forward Deployed AI Engineer. AI agents, ML pipelines and data engineering.',
	ogTitle: 'Andric Ang | Aspiring Forward Deployed AI Engineer',
	ogDescription: 'SMU Information Systems student and aspiring Forward Deployed AI Engineer.',
	ogUrl: 'https://cirdna.github.io/',
})

const internships = roles.filter((r) => r.internship)
const featured = completed.filter((p) => p.featured)
</script>

<template>
	<section class="hero">
		<div class="container hero-grid">
			<div class="reveal">
				<div class="status-pill"><span class="dot"></span>Open to AI and data internships</div>
				<h1>Andric <span class="accent">Ang</span></h1>
				<p class="role">Aspiring Forward Deployed AI Engineer</p>
				<p class="intro">
					Information Systems undergraduate at Singapore Management University. I like embedding with teams, finding where AI actually helps,
					and building the agents, ML pipelines and data plumbing that make it work inside real systems.
				</p>
				<div class="hero-actions">
					<NuxtLink class="btn btn-primary" to="/portfolio">See my work <span class="arrow">&rarr;</span></NuxtLink>
					<a class="btn btn-ghost" :href="links.resume" target="_blank" rel="noopener noreferrer">Resume</a>
					<a class="btn btn-ghost" :href="links.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
				</div>
			</div>
			<div class="hero-photo reveal" style="--d: 0.15s">
				<img src="/images/me-web.jpg" alt="Andric Ang on a tree-lined street in autumn" width="720" height="900" />
				<div class="photo-tag"><strong>Year 2 · SMU</strong><span>BSc Information Systems</span></div>
			</div>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<p class="eyebrow reveal">Highlights</p>
			<h2 class="section-title reveal">What my work has changed</h2>
			<p class="section-lead reveal">Results from my three internships.</p>
			<div class="bento">
				<div class="tile tile-feature span-4 reveal">
					<div class="label">Accenture · Data Engineering Intern</div>
					<div class="big">10 FTEs</div>
					<h3>of effort saved by AI agents I helped build</h3>
					<p>
						A Requirement Gathering Agent and a Data Model Agent for the Data Delivery team, helping it move from requirements to design faster
						and more consistently.
					</p>
					<div class="agent-flow"><span>Requirement Gathering Agent</span><span>Data Model Agent</span></div>
				</div>
				<div class="tile span-2 reveal" style="--d: 0.08s">
					<div class="label">Accenture</div>
					<div class="big">40%</div>
					<p>of manual tasks in a data ingestion pipeline automated by my AI-agent prototype.</p>
				</div>
				<div class="tile span-2 reveal" style="--d: 0.16s">
					<div class="label">SkillsFuture Singapore</div>
					<div class="big">50%</div>
					<p>more variety in the resumes the Smart Virtual Counsellor could process, using OCR and NLP. Deployed on GCP.</p>
				</div>
				<div class="tile tile-wide span-6 reveal">
					<div class="label">NCS</div>
					<p>
						<strong>Faster reporting.</strong> Built an interactive dashboard of key data points that cut the time spent pulling data by hand
						for reports, after staging archived historical data into the production database.
					</p>
				</div>
			</div>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<p class="eyebrow reveal">Testimonial</p>
			<figure class="testimonial reveal">
				<blockquote>
					<p class="testimonial-quote">&ldquo;{{ testimonial.quote }}&rdquo;</p>
					<ul class="testimonial-highlights">
						<li v-for="h in testimonial.highlights" :key="h">&ldquo;{{ h }}&rdquo;</li>
					</ul>
				</blockquote>
				<figcaption>
					<strong>{{ testimonial.name }}</strong>
					<span>{{ testimonial.title }}</span>
					<span class="testimonial-context">{{ testimonial.context }}</span>
				</figcaption>
			</figure>
		</div>
	</section>

	<section class="section section-paper">
		<div class="container">
			<p class="eyebrow reveal">Experience</p>
			<h2 class="section-title reveal">Where I've worked</h2>
			<p class="section-lead reveal">Three data internships across consulting, tech services and government.</p>
			<ul class="rows">
				<li v-for="r in internships" :key="r.org" class="row reveal">
					<span class="row-date">{{ r.dates }}</span>
					<div>
						<h3>{{ internshipNames[r.org] ?? r.org }}</h3>
						<div class="role">{{ r.title.replace(' (Industry Project)', '') }}</div>
						<p>{{ r.summary }}</p>
					</div>
				</li>
			</ul>
			<div class="mt-48 reveal">
				<NuxtLink class="btn btn-ghost" to="/about#experience">Full experience <span class="arrow">&rarr;</span></NuxtLink>
			</div>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<div class="section-head-row">
				<div>
					<p class="eyebrow reveal">Projects</p>
					<h2 class="section-title reveal">Selected work</h2>
					<p class="section-lead reveal">A few things I've built. More, including what I'm working on now, on the portfolio page.</p>
				</div>
				<NuxtLink class="btn btn-ghost reveal" to="/portfolio">All projects <span class="arrow">&rarr;</span></NuxtLink>
			</div>
			<div class="grid grid-3">
				<ProjectCard v-for="(p, i) in featured" :key="p.title" :project="p" :delay="i * 0.08" />
			</div>
		</div>
	</section>
</template>
