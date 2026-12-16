export interface Project {
	title: string
	description: string
	tags: string[]
	image?: string
	alt?: string
	link?: string
	linkText?: string
	meta?: string
	/** Shown as a badge; set only for unfinished work */
	status?: 'In progress' | 'Early stage'
	featured?: boolean
}

export const inProgress: Project[] = [
	{
		title: 'AITHENA',
		description:
			'A contract-ingestion tool for the SMU LIT Legal-Tech Hackathon 2026 that surfaces obligations, renewal dates and conflicts across contracts, with clause-level provenance. Built with Claude Code.',
		tags: ['Legal tech', 'Claude Code'],
		meta: 'Hackathon',
		status: 'In progress',
	},
	{
		title: 'NextOwner',
		description:
			'A web app for business-handover readiness and successor matching, where an AI agent interviews founders and maps their workflows. Currently at the wireframing stage.',
		tags: ['AI agents', 'Product design'],
		meta: 'Side project',
		status: 'Early stage',
	},
]

export const completed: Project[] = [
	{
		title: 'Smart Virtual Counsellor',
		description:
			'AI job counsellor built during my SkillsFuture Singapore internship. OCR and NLP pipelines (NER, semantic similarity) extract skills from resumes, match users to roles, show their skill gaps and recommend courses. Deployed on GCP and on-premise servers.',
		tags: ['NLP', 'OCR', 'TensorFlow', 'MongoDB', 'GCP'],
		image: 'ssg_svc.jpg',
		alt: 'Smart Virtual Counsellor interface',
		link: 'https://youtu.be/qYQTSmmsmM4',
		linkText: 'Watch the trailer',
		meta: 'SkillsFuture Singapore',
		featured: true,
	},
	{
		title: 'Signal: sign-language interpreter',
		description:
			'Peer-to-peer video-call website that tracks hands and predicts signs live for both users with a custom CNN, so people who don’t know sign language can follow along.',
		tags: ['CNN', 'Python', 'Flask', 'TensorFlow/Keras'],
		image: 'Signal.png',
		alt: 'Signal app screenshot',
		link: 'https://github.com/Cirdna/Signal',
		meta: 'Computer vision',
		featured: true,
	},
	{
		title: 'DCADA-GAN',
		description:
			'DCGAN-style architectures with adaptive discriminator augmentation on CIFAR-10. Experimented with augmentation policies, loss dynamics and hyperparameters to reduce mode collapse and stabilise training on small datasets.',
		tags: ['GANs', 'TensorFlow/Keras'],
		image: 'GAN.jpg',
		alt: 'GAN training code',
		link: 'https://github.com/Cirdna/DCADA-GAN',
		meta: 'Generative models',
		featured: true,
	},
	{
		title: 'Lunar Lander with reinforcement learning',
		description: 'Solved the LunarLander-v2 environment with a Double DQN and compared it against a standard DQN.',
		tags: ['Reinforcement learning', 'DQN / DDQN', 'TensorFlow/Keras'],
		image: 'LunarLander.jpg',
		alt: 'Lunar lander environment',
		link: 'https://github.com/Cirdna/LunarLanderV2',
	},
	{
		title: 'JustTAXI: safe-ride prediction',
		description:
			'End-to-end ML pipeline classifying safe and high-risk drivers from over 7 million rows of taxi telemetry, with feature generation and aggregation, outlier treatment, SMOTE and undersampling, plus Tableau visualisations of the findings.',
		tags: ['Python', 'pandas', 'Tableau'],
		image: 'JustTaxi.jpg',
		alt: 'Taxi telemetry visualisation',
		meta: 'Oct 2021 – Mar 2022',
	},
	{
		title: 'Air-pollution time series',
		description: 'ARIMA models forecasting the next 60 days for each gas, using the ADF stationarity test, seasonal decomposition and grid search.',
		tags: ['Python', 'ARIMA'],
		image: 'Arima.jpg',
		alt: 'Air pollution forecast chart',
	},
	{
		title: 'Music store data warehouse',
		description: 'Cleaned raw data with pandas and NumPy, designed an ERD, built the SQL database and load pipeline, then queried it for insights.',
		tags: ['Python', 'SQL', 'ERD'],
		image: 'MusicStore.jpg',
		alt: 'Music store database diagram',
	},
	{
		title: 'Mall customer segmentation',
		description: 'Compared and tuned clustering algorithms, identified six customer segments and ranked them by value to the mall.',
		tags: ['Python', 'Clustering'],
		image: 'Clustering.jpg',
		alt: 'Customer cluster plot',
	},
	{
		title: 'CIFAR-10 image classifier',
		description: 'Built and trained a convolutional neural network to classify CIFAR-10 images.',
		tags: ['CNN', 'TensorFlow/Keras'],
		image: 'CNN.jpg',
		alt: 'CIFAR-10 sample images',
	},
	{
		title: 'Air passengers and cargo analysis',
		description: 'Merged passenger and cargo datasets, preprocessed and visualised them, and made recommendations from the analysis.',
		tags: ['Python', 'Tableau'],
		image: 'DAVI.jpg',
		alt: 'Air passenger data visualisation',
	},
]
