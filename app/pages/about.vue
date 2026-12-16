<script setup lang="ts">
import { roles, education, certifications, skillGroups, activities } from '~/data/experience'

// Keep the old .html URLs working
definePageMeta({ alias: ['/about.html'] })

useSeoMeta({
	title: 'About | Andric Ang',
	description: 'About Andric Ang: experience at Accenture, NCS and SkillsFuture Singapore, skills, education and certifications.',
	ogTitle: 'About | Andric Ang',
	ogUrl: 'https://cirdna.github.io/about',
})
</script>

<template>
	<section class="page-hero">
		<div class="container">
			<p class="eyebrow reveal">About</p>
			<h1 class="reveal">Finding where AI helps, <span class="accent">then building it.</span></h1>
			<p class="reveal">Year 2 Information Systems student at SMU, with three data internships and a habit of building things to see if they work.</p>
		</div>
	</section>

	<section class="section" style="padding-top: 24px">
		<div class="container split">
			<div class="about-photo reveal">
				<img src="/images/me-web.jpg" alt="Andric Ang" width="720" height="900" loading="lazy" />
			</div>
			<div class="prose reveal">
				<p class="lede">
					I'm an aspiring Forward Deployed AI Engineer. What I enjoy most is sitting with a team, understanding how they actually work, and
					finding the places where AI can take real effort off their plate. Then I prototype it, integrate it into what they already use, and
					iterate until it sticks.
				</p>
				<p>
					Most recently at <strong>Accenture</strong>, I ran user research with the Data Delivery team and helped build AI agents for
					requirement gathering and data modelling. Together they saved the team the equivalent of 10 FTEs of effort. Before that I worked on
					production data at <strong>NCS</strong> and built and deployed an OCR and NLP job-matching app for
					<strong>SkillsFuture Singapore</strong>.
				</p>
				<p>
					I'm on track for Summa Cum Laude at SMU, made the Dean's List (AY2025/26) and am an SMU Merit Scholar. I also mentor at Coders
					Assembly, will be a Teaching Assistant for Data Structures and Algorithms from January 2027, was a Teaching Assistant for
					Economics &amp; Society, and was a finalist at <strong>BrainHack TIL-AI 2026</strong>.
				</p>
				<p>
					Outside of work I'm a competitive gamer who reviews his own stats to improve (I founded and ran an eSports team for four years), and
					I'm into custom mechanical keyboards, pool and academic philosophy.
				</p>
			</div>
		</div>
	</section>

	<section id="experience" class="section section-paper">
		<div class="container">
			<p class="eyebrow reveal">Experience</p>
			<h2 class="section-title reveal">Work and campus roles</h2>
			<p class="section-lead reveal">From most recent.</p>
			<ol class="timeline">
				<li v-for="r in roles" :key="r.title + r.org" class="timeline-item reveal">
					<div class="timeline-head">
						<h3>{{ r.title }}</h3>
						<span class="timeline-date">{{ r.dates }}</span>
					</div>
					<p class="timeline-org">{{ r.org }}</p>
					<ul v-if="r.points.length">
						<li v-for="(pt, i) in r.points" :key="i" v-html="pt" />
					</ul>
					<a v-if="r.reference" class="inline-link ref-link" :href="r.reference.href" target="_blank" rel="noopener">{{ r.reference.label }} <span class="arrow">&nearr;</span></a>
				</li>
			</ol>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<p class="eyebrow reveal">Skills</p>
			<h2 class="section-title reveal">What I work with</h2>
			<p class="section-lead reveal">The tools behind the projects and internships on this site.</p>
			<div class="grid grid-3">
				<div v-for="g in skillGroups" :key="g.name" class="skill-group reveal">
					<h3>{{ g.name }}</h3>
					<ul class="chips">
						<li v-for="s in g.items" :key="s" class="chip">{{ s }}</li>
					</ul>
				</div>
			</div>
		</div>
	</section>

	<section class="section section-paper">
		<div class="container grid grid-2" style="gap: 56px">
			<div class="reveal">
				<p class="eyebrow">Education</p>
				<h2 class="section-title">Education</h2>
				<ul class="list-clean">
					<li v-for="e in education" :key="e.name">
						<div>
							<strong>{{ e.name }}</strong>
							<div class="sub">{{ e.detail }}</div>
						</div>
						<span class="year">{{ e.years }}</span>
					</li>
				</ul>
			</div>
			<div class="reveal">
				<p class="eyebrow">Certifications</p>
				<h2 class="section-title">Certifications</h2>
				<ul class="list-clean">
					<li v-for="c in certifications" :key="c.name">
						<div>
							<strong>{{ c.name }}</strong>
							<div class="sub">{{ c.issuer }}</div>
						</div>
						<span class="year">{{ c.year }}</span>
					</li>
				</ul>
			</div>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<p class="eyebrow reveal">Competitions and leadership</p>
			<h2 class="section-title reveal">Beyond the classroom</h2>
			<div class="grid grid-3 mt-48">
				<article v-for="a in activities" :key="a.title" class="card card-plain reveal">
					<div class="card-body">
						<div class="card-meta"><span>{{ a.meta }}</span></div>
						<h3>{{ a.title }}</h3>
						<p>{{ a.text }}</p>
					</div>
				</article>
			</div>
		</div>
	</section>
</template>
