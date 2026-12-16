<script setup lang="ts">
import type { Project } from '~/data/projects'

const props = defineProps<{ project: Project; delay?: number }>()
const p = props.project
const tag = p.link ? 'a' : 'article'
const attrs = p.link ? { href: p.link, target: '_blank', rel: 'noopener noreferrer' } : {}
</script>

<template>
	<component :is="tag" v-bind="attrs" class="card reveal" :class="{ 'card-plain': !p.image }" :style="delay ? { '--d': `${delay}s` } : undefined">
		<div v-if="p.image" class="card-media"><img :src="`/images/${p.image}`" :alt="p.alt" loading="lazy" /></div>
		<div class="card-body">
			<div v-if="p.meta || p.status || p.award" class="card-meta">
				<span>{{ p.meta }}</span>
				<span v-if="p.status" class="badge-progress">{{ p.status }}</span>
				<span v-else-if="p.award" class="badge-award">{{ p.award }}</span>
			</div>
			<h3>{{ p.title }}</h3>
			<p>{{ p.description }}</p>
			<ul class="chips">
				<li v-for="t in p.tags" :key="t" class="chip">{{ t }}</li>
			</ul>
			<div v-if="p.link" class="card-footer">
				<span class="card-link">{{ p.linkText ?? 'View on GitHub' }} <span class="arrow">&rarr;</span></span>
			</div>
		</div>
	</component>
</template>
