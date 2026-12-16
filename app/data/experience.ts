export interface Role {
	title: string
	org: string
	dates: string
	/** One-line summary used on the home page */
	summary?: string
	/** Bullet points for the About page; may contain <strong> tags */
	points: string[]
	internship?: boolean
}

export const roles: Role[] = [
	{
		title: 'Teaching Assistant, Data Structures and Algorithms (incoming)',
		org: 'Singapore Management University',
		dates: 'Jan 2027 – May 2027',
		points: [],
	},
	{
		title: 'Coders Assembly Mentor',
		org: 'Singapore Management University',
		dates: 'Aug 2026 – Present',
		points: ['Mentor students on Programming Fundamentals and Web Application Development.'],
	},
	{
		title: 'Fintech Researcher',
		org: 'Singapore Management University',
		dates: 'Aug 2026 – Present',
		points: [],
	},
	{
		title: 'Teaching Assistant, Economics & Society',
		org: 'Singapore Management University',
		dates: 'Aug 2026 – Dec 2026',
		points: [],
	},
	{
		title: 'Data Engineering Intern',
		org: 'Accenture Singapore',
		dates: 'May 2026 – Aug 2026',
		internship: true,
		reference: { label: 'Reference letter from my manager (PDF)', href: '/docs/accenture-reference-letter.pdf' },
		summary:
			'Helped build AI agents for requirement gathering and data modelling, prototyped an AI-agent automation for a data ingestion pipeline, ran user research and supported a client tender.',
		points: [
			'<strong>Requirement Gathering Agent:</strong> helped design and build an AI agent for the Data Delivery team that captures requirements more consistently, completely and quickly, with less back-and-forth.',
			'<strong>Data Model Agent:</strong> contributed to an agent that speeds up data modelling, so the team moves from requirements to design faster and more consistently.',
			'Together, these two agents saved the Data Delivery team the equivalent of <strong>10 FTEs</strong> of effort.',
			'Designed and deployed a prototype AI-agent automation that automated <strong>40%</strong> of manual tasks in the data ingestion pipeline.',
			'Ran user research to uncover pain points, then turned the findings into automation strategies for end users.',
			'Supported proposal development and solution planning for a client tender.',
		],
	},
	{
		title: 'Data Analytics Intern',
		org: 'NCS Group',
		dates: 'Sep 2022 – Feb 2023',
		internship: true,
		summary:
			'Processed and staged large historical datasets into production in SAS, traced data inconsistencies to their root causes, and built a dashboard that cut manual report pulls.',
		points: [
			'Preprocessed, cleansed and staged archived historical data into the production database using SAS, picked up on the job.',
			'Explored the data to find inconsistencies and trace their root causes.',
			'Built an interactive dashboard of key data points, cutting the time spent pulling data for reports.',
			"Worked in production and development environments with exposure to DevOps, and wrote the project's onboarding guide.",
		],
	},
	{
		title: 'Data Science Intern (Industry Project)',
		org: 'SkillsFuture Singapore',
		dates: 'Mar 2022 – Sep 2022',
		internship: true,
		summary:
			'Built the Smart Virtual Counsellor, an OCR and NLP job-matching app deployed on GCP, and led the team as Scrum Master.',
		points: [
			'Built the Smart Virtual Counsellor, an AI job counsellor using OCR and NLP (named entity recognition, semantic similarity) to extract skills from resumes and match users to roles, increasing resume processing variety by 50%.',
			'Full-stack build with TensorFlow and MongoDB that shows skill gaps per role and recommends courses.',
			'Deployed and maintained the app on Google Cloud Platform and on-premise servers.',
			'Led the cross-functional team as Scrum Master through multiple Agile iterations, delivering on time.',
		],
	},
	{
		title: 'Founder and Owner',
		org: 'DefianceEsports',
		dates: 'Dec 2016 – Feb 2021',
		points: [
			'Founded and ran an eSports organisation of 30+ members competing in Rainbow Six Siege and Overwatch tournaments.',
			'Resolved conflicts, scheduled practice, set team goals and strategy, and used match statistics to find areas to improve.',
		],
	},
]

/** Short display names for the home page list */
export const internshipNames: Record<string, string> = {
	'Accenture Singapore': 'Accenture',
	'NCS Group': 'NCS',
	'SkillsFuture Singapore': 'SkillsFuture Singapore',
}

export const education = [
	{
		name: 'Singapore Management University',
		detail: "BSc (Information Systems) · cGPA 4.00 / 4.00 (uncapped 4.06) · Dean's List AY2025/26 · SMU Merit Scholar",
		years: '2025 – 2029 (expected)',
	},
	{
		name: 'Singapore Polytechnic',
		detail: 'Diploma in Applied Artificial Intelligence and Analytics',
		years: '2020 – 2023',
	},
	{
		name: "Saint Andrew's Secondary School",
		detail: 'GCE O Levels · Chairman, Robotics Club',
		years: '2016 – 2019',
	},
]

export const certifications = [
	{ name: 'Scrum Master Certified (SMC)', issuer: 'AgileAsia', year: '2022' },
	{ name: 'Fundamentals of Deep Learning', issuer: 'NVIDIA Deep Learning Institute', year: '2022' },
	{ name: 'SAS Programming 1: Essentials', issuer: 'SAS', year: '2022' },
	{ name: 'Azure AI Fundamentals (AI-900)', issuer: 'Microsoft', year: '2021' },
]

export const skillGroups = [
	{
		name: 'AI and ML',
		items: ['AI agents', 'NLP (NER, semantic similarity)', 'OCR', 'TensorFlow/Keras', 'scikit-learn', 'CNNs', 'GANs', 'Reinforcement learning', 'ARIMA', 'Clustering'],
	},
	{
		name: 'Data',
		items: ['Python', 'SQL', 'SAS', 'pandas', 'NumPy', 'Ingestion pipelines', 'Data modelling', 'ERD and database design', 'Tableau', 'Power BI'],
	},
	{
		name: 'Engineering and ways of working',
		items: ['Google Cloud Platform', 'MongoDB', 'Flask', 'JavaScript', 'HTML', 'Git/GitHub', 'User research', 'Requirements gathering', 'Scrum'],
	},
]

export const activities = [
	{
		meta: 'Jun 2026 · DSTA',
		title: 'BrainHack TIL-AI 2026 Finalist',
		text: "Team of five competing across computer vision, NLP, adversarial ML and autonomous agents. For the agents challenge we experimented with PPO, residual RL, genetic algorithms and self-play; our finals agent was rule-based with BFS pathfinding, tuned through A/B tests. We also debugged a deployment issue where floating-point non-determinism under server threading changed the agent's decisions.",
	},
	{
		meta: 'SMU',
		title: 'Case competitions',
		text: 'Participated in the Venture Capital Case Competition, the Tiger Brokers WiT Case Competition and SMU Legal Tech Innovation 2026.',
	},
	{
		meta: "Saint Andrew's Secondary School",
		title: 'Chairman, Robotics Club',
		text: "Led the club's fundraising, technical direction and competition strategy. The fundraising initiative I started paid for competitive robot builds and is still running. Represented the school nationally, finishing top 4 at IDE.",
	},
]
