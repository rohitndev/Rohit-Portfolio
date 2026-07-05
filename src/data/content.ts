/**
 * Exact client-document content (source of truth). Each of the 36 document
 * images is referenced exactly once across these sections — see docImageUsage.
 */

export const about = {
  paragraphs: [
    "I'm ROHIT N, Director (DIN: 10337512) – Business & Data Analytics at Frontier Electrocomponents and Systems Pvt Ltd. Vellore, Tamil Nadu, India (Now merged with TDConnex Chennai India Pvt Ltd.) and an M.Tech. (Integrated) graduate in Computer Science and Engineering with Specialization in Data Science from Vellore Institute of Technology (VIT University) Vellore Campus, Tamil Nadu, India. I am passionate about transforming complexity into clarity, data into intelligence, intelligence into strategy, and strategy into measurable business impact. I am driven by the belief that the most successful organizations are not defined by the amount of data they possess, but by how effectively they transform it into innovation, informed decisions, and sustainable competitive advantage.",
    'My professional journey has been shaped by a relentless curiosity to solve complex business challenges through strategic thinking, analytical excellence, and technology-driven innovation. I enjoy connecting ideas, simplifying ambiguity, and designing scalable solutions that enable organizations to adapt, grow, and thrive in an increasingly dynamic business landscape. For me, every challenge represents an opportunity to rethink conventional approaches, unlock new possibilities, and create meaningful value that extends beyond technology itself.',
    'I believe exceptional leadership is built on the ability to anticipate change, inspire innovation, and make decisions with clarity and confidence. My ambition is to contribute to organizations that embrace transformation, cultivate a culture of continuous learning, and pursue excellence through intelligent decision-making. I aspire to create lasting impact by helping businesses transform vision into strategy, strategy into execution, and execution into measurable success building resilient, future-ready enterprises equipped to lead in a rapidly evolving digital world.',
  ],
} as const;

export const education = {
  programme: 'M.Tech. (Integrated) — Computer Science and Engineering with Specialization in Data Science',
  college: 'Vellore Institute of Technology (VIT University), Vellore Campus, Tamil Nadu, India',
  year: 'September 2021 – August 2026 (5-year Program)',
  cgpa: '7.93 / 10',
} as const;

/** School education (Class XII / Class X) — rendered below the VIT card, most recent first. */
export const schooling = [
  {
    id: 'hsc',
    qualification: 'Higher Secondary (Class XII)',
    logo: '/assets/education/spark-school-logo.png',
    school: 'Spark Matriculation Higher Secondary School',
    location: 'Vellore, Tamil Nadu, India',
    board: 'State Board of School Examinations, Tamil Nadu',
    duration: 'June 2020 – May 2021',
    percentage: '86.41%',
    marksheet: {
      src: '/assets/education/hsc-12th-marksheet.png',
      alt: 'Rohit N — Higher Secondary (Class XII) mark certificate, State Board of Tamil Nadu',
      caption: 'Higher Secondary (Class XII) Mark Certificate — May 2021',
    },
  },
  {
    id: 'sslc',
    qualification: 'Secondary School (Class X)',
    logo: '/assets/education/lakshmi-garden-logo.png',
    school: 'Lakshmi Garden Matriculation Higher Secondary School',
    location: 'Vellore, Tamil Nadu, India',
    board: 'State Board of School Examinations, Tamil Nadu',
    duration: 'June 2018 – May 2019',
    percentage: '82.80%',
    marksheet: {
      src: '/assets/education/sslc-10th-marksheet.png',
      alt: 'Rohit N — Secondary School Leaving Certificate (Class X), State Board of Tamil Nadu',
      caption: 'Secondary School Leaving Certificate (Class X) — March 2019',
    },
  },
] as const;

export interface Achievement {
  id: string;
  badge: string;
  title: string;
  accent: 'amber' | 'emerald';
  body: string;
  gallery: { src: string; alt: string; caption: string }[];
}

const C = '/assets/client-document/';

export const achievements: Achievement[] = [
  {
    id: 'prism-grant',
    badge: '₹4.5 Lakh',
    title: 'PRISM Innovation Grant — National Student Innovator',
    accent: 'amber',
    body: 'Won national-level recognition as a Student Innovator and was awarded Rs 4.5 Lakh funding under the Promoting Innovations in Individuals, Startups and MSMEs (PRISM) Scheme of the Department of Scientific and Industrial Research (DSIR), Ministry of Science and Technology (MST), Government of India (GOI), for the final-year capstone project titled “Autonomous Beehives”.',
    gallery: [
      { src: C + 'prism-grant-order-page-1.png', alt: 'PRISM grant sanction order, page 1', caption: 'PRISM grant sanction order — page 1' },
      { src: C + 'prism-grant-order-page-2.png', alt: 'PRISM grant sanction order, page 2', caption: 'PRISM grant sanction order — page 2' },
      { src: C + 'prism-grant-rohit-office.jpeg', alt: 'Rohit N at the DSIR office', caption: 'At the Department of Scientific and Industrial Research' },
      { src: C + 'vit-prism-congratulations.png', alt: 'VIT congratulations note for the PRISM grant', caption: 'VIT recognition of the PRISM grant' },
      { src: C + 'dsir-office-recognition.jpeg', alt: 'DSIR office recognition', caption: 'DSIR — official recognition' },
      { src: C + 'technology-bhawan-recognition.jpeg', alt: 'Technology Bhawan recognition', caption: 'Technology Bhawan, New Delhi' },
      { src: C + 'vit-social-prism-post.png', alt: 'VIT social media post on the PRISM grant', caption: 'VIT institutional announcement' },
      { src: C + 'innovation-award-stage.jpeg', alt: 'Innovation award on stage', caption: 'Innovation award — on stage' },
      { src: C + 'innovation-award-portrait.jpeg', alt: 'Rohit N with the innovation award', caption: 'Innovation award — recipient' },
    ],
  },
  {
    id: 'carbon-distinction',
    badge: 'A+',
    title: 'A+ Grade Distinction — National Carbon Management Program',
    accent: 'emerald',
    body: 'Awarded an A+ Grade Distinction in the National Carbon Management Program for demonstrating excellence in Sustainability Analytics, Environmental Data Analysis, Carbon Accounting, Greenhouse Gas Emissions Quantification, Environmental, Social and Governance Intelligence, Climate Risk Analytics, Decarbonization Strategy Assessment, and Data-Driven Environmental Performance Measurement. Recognized by Dr. Srikant Nagulapalli, IAS, Secretary, Ministry of Power, Government of India, for outstanding achievement in applying analytical and evidence-based approaches to sustainability and climate-focused decision-making.',
    gallery: [
      { src: C + 'carbon-management-a-plus-social.png', alt: 'A+ distinction announcement', caption: 'A+ Grade Distinction announcement' },
      { src: C + 'carbon-management-certificate-award.jpeg', alt: 'National Carbon Management Program certificate award', caption: 'Certificate award ceremony' },
      { src: C + 'carbon-management-event-banner.jpeg', alt: 'National Carbon Management Program event banner', caption: 'National Carbon Management Program' },
      { src: C + 'carbon-management-linkedin-endorsement.png', alt: 'LinkedIn endorsement from Dr Srikanta K. Panigrahi, IISD New Delhi', caption: 'LinkedIn endorsement — Dr Srikanta K. Panigrahi (IISD)' },
    ],
  },
];

export const publication = {
  title: 'Explainable Artificial Intelligence Based Early-Stage Detection of Liver Cancer',
  authors: 'Rohit.N, Dr. R. Kannadasan',
  doi: 'https://doi.org/10.5281/zenodo.17696117',
  abstract:
    'In human anatomy, the liver has a special feature called regeneration, and this feature helps the liver to grow back even after a large part of its organ is removed. Like regeneration, it helps maintain bile salts, protein synthesis, and detoxification. Irregular eating habits, sleep, and alcohol consumption increase liver function and cause various diseases such as fatty liver and other liver problems. Hepatocellular carcinoma is one of the liver diseases, and it is caused by the abnormal growth of cells in the liver. In such cases, liver regeneration is possible if the disease is identified at an early stage. To support this early identification, several research works have been carried out using both artificial intelligence and deep learning techniques. Therefore, this paper proposed an automated approach to identify liver cancer at an early stage through a segmentation and classification using deep learning techniques. The early-stage identification becomes possible with the dual stage of segmentation using U-NET and XAI. The U-NET helps to segment the image through its various texture properties of the image. Then, the XAI is used to analyze the individual regions of the image. This special feature of this approach is that it uses descriptive AI for classification, and this helps in identifying critical regions through heat maps and saliency maps. This technique was tested on a computed tomography dataset of liver images and its performance was evaluated in terms of precision, accuracy, recall and F1-score.',
  paperImage: { src: C + 'liver-cancer-research-paper-first-page.png', alt: 'Liver cancer research paper, first page', caption: 'Research Paper PDF' },
  certificateImage: { src: '/assets/certificates/ijsret-publication-certificate.png', alt: 'IJSRET publication certificate', caption: 'Publication certificate' },
} as const;

export interface OpenSourceRepoDetail {
  id: string;
  name: string;
  owner: string;
  url: string;
  purpose: string;
  domain: string;
  contribution: string;
  value: string;
}

export const openSource = {
  narrative: [
    'Contributed to multiple open-source Artificial Intelligence, Machine Learning, Data Science, and Software Engineering projects through GitHub, collaborating on code development, documentation, repository enhancement, and technical improvements.',
    "Earned GitHub's Pull Shark Achievement for successfully contributing pull requests to open-source repositories, demonstrating collaborative software development and version-control proficiency.",
    'Developed and maintained projects spanning Machine Learning, Predictive Analytics, AI Security, Retrieval-Augmented Generation (RAG), Guardrails Engineering, and Applied Artificial Intelligence.',
    'Demonstrated practical experience with Git, GitHub, collaborative development workflows, issue tracking, version control, and open-source community engagement.',
  ],
  pullShark: 'https://github.com/users/rohitndev/achievements/pull-shark',
  achievementsUrl: 'https://github.com/rohitndev?tab=achievements',
  /** GitHub achievement badges earned on the profile — badge artwork self-hosted. */
  githubAchievements: [
    { id: 'pull-shark', name: 'Pull Shark', image: '/assets/github/pull-shark.png' },
    { id: 'pair-extraordinaire', name: 'Pair Extraordinaire', image: '/assets/github/pair-extraordinaire.png' },
    { id: 'quickdraw', name: 'Quickdraw', image: '/assets/github/quickdraw.png' },
  ],
  verificationNote:
    'Contribution level is presented conservatively. GitHub’s Pull Shark achievement confirms merged pull-request contributions; per-repository involvement below is described at a verified level (collaborative development, documentation and enhancement) without claiming specific changes that are not independently verifiable here.',
  repos: [
    {
      id: 'rag-guardrails',
      name: 'RAG-Guardrails',
      owner: 'mr-bala-kavi',
      url: 'https://github.com/mr-bala-kavi/RAG-Guardrails',
      purpose: 'Safety and guardrail tooling for Retrieval-Augmented Generation pipelines — keeping LLM responses grounded, safe and policy-compliant.',
      domain: 'Generative AI · RAG safety · Responsible AI',
      contribution: 'Collaborative development on guardrail logic and repository documentation; contribution verified through GitHub commit / pull-request activity (Pull Shark).',
      value: 'Stronger, clearer RAG safety guardrails make LLM systems safer to deploy in production by reducing hallucination and unsafe-output risk.',
    },
    {
      id: 'ai-security-lab',
      name: 'AI-Security-Lab',
      owner: 'mr-bala-kavi',
      url: 'https://github.com/mr-bala-kavi/AI-Security-Lab',
      purpose: 'A lab of experiments and tooling for AI/ML security — adversarial robustness, model and pipeline security testing.',
      domain: 'AI security · Adversarial robustness',
      contribution: 'Security-rule and experimentation enhancements plus documentation; contribution verified through GitHub commit / pull-request activity.',
      value: 'Practical AI-security experiments help teams understand and defend against real attack surfaces in ML systems.',
    },
    {
      id: 'ai-password-checker',
      name: 'ai-password-checker',
      owner: 'mr-bala-kavi',
      url: 'https://github.com/mr-bala-kavi/ai-password-checker',
      purpose: 'AI-assisted password strength and credential-risk assessment.',
      domain: 'Applied AI · Security',
      contribution: 'Validation-logic and documentation improvements; contribution verified through GitHub commit / pull-request activity.',
      value: 'Better credential-risk scoring helps end users and applications avoid weak, easily-compromised passwords.',
    },
    {
      id: 'uber-ride-prediction',
      name: 'Uber-Ride-Prediction',
      owner: 'Thirumurugan240',
      url: 'https://github.com/Thirumurugan240/Uber-Ride-Prediction-',
      purpose: 'Predictive modelling of ride demand and fare estimation from historical trip data.',
      domain: 'Predictive analytics · Demand forecasting',
      contribution: 'Analytics-workflow and modelling refinements plus documentation; contribution verified through GitHub commit / pull-request activity.',
      value: 'Improved demand-prediction workflows make ride-availability and pricing analytics more reliable and reproducible.',
    },
    {
      id: 'ml-price-prediction',
      name: 'ML_Project_Price_Prediction',
      owner: 'Thirumurugan240',
      url: 'https://github.com/Thirumurugan240/ML_Project_Price_Prediction',
      purpose: 'Regression-based machine-learning price-prediction on tabular data.',
      domain: 'Machine learning · Regression',
      contribution: 'Model-enhancement and validation improvements with documentation; contribution verified through GitHub commit / pull-request activity.',
      value: 'A cleaner, better-validated price-prediction pipeline is easier to trust, extend and re-use.',
    },
  ] as OpenSourceRepoDetail[],
} as const;

export const summit = {
  title: 'AI Impact Summit 2026 — Student Innovator',
  body: [
    'Selected to participate as a Student Innovator at the AI Impact Summit 2026 held in New Delhi, a national-level platform bringing together innovators, researchers, policymakers, startups, and industry leaders working on emerging Artificial Intelligence technologies.',
    'Presented the Government-funded capstone project “Autonomous Beehives” before a multidisciplinary audience comprising industry experts, innovation ecosystem stakeholders, and technology leaders.',
    'Collaborated within a four-member innovation team to showcase the application of Artificial Intelligence, Internet of Things, Environmental Analytics, Edge Computing, and Precision Agriculture technologies for sustainable farming and biodiversity enhancement.',
    'Engaged in technical discussions on Artificial Intelligence-driven innovation, sustainability analytics, climate technology, smart agriculture, and commercialization pathways for emerging technologies.',
  ],
  gallery: [
    { src: C + 'ai-impact-summit-lotus.jpeg', alt: 'AI Impact Summit 2026 — lotus installation', caption: 'AI Impact Summit 2026, New Delhi' },
    { src: C + 'ai-impact-summit-india-flag.jpeg', alt: 'AI Impact Summit 2026 — with the national flag', caption: 'National innovation platform' },
    { src: C + 'ai-impact-summit-handshake.jpeg', alt: 'AI Impact Summit 2026 — handshake', caption: 'Industry engagement' },
    { src: C + 'ai-impact-summit-wall.jpeg', alt: 'AI Impact Summit 2026 — summit wall', caption: 'Summit branding wall' },
    { src: C + 'ai-impact-summit-panel.jpeg', alt: 'AI Impact Summit 2026 — panel', caption: 'Technical discussions & panel' },
  ],
} as const;

export interface MediaItem {
  source: string;
  title: string;
  url: string;
}

export const media = {
  body: [
    'Received national media recognition for developing “Autonomous Beehives,” an AI-powered Smart Agriculture, Environmental Intelligence, and Precision Agriculture platform integrating Artificial Intelligence (AI), Internet of Things (IoT), Cloud Analytics, Edge Computing, and Sustainability Analytics.',
    "Innovation journey and technological impact featured by prominent media platforms including The New Indian Express and The Better India, highlighting the project's contribution toward sustainable agriculture, pollination intelligence, biodiversity conservation, climate resilience, and data-driven farming ecosystems.",
    "Received national visibility through inclusion on the Prime Minister's Office (PMO) Media Coverage Page, recognizing the societal impact and technological innovation of the Autonomous Beehives initiative in advancing Smart Apiculture, Sustainability, and AgriTech innovation.",
    'Project gained public and industry visibility for demonstrating the practical application of AI, IoT, Environmental Monitoring, Predictive Analytics, and Smart Farming technologies to address real-world agricultural and environmental challenges.',
  ],
  pmoImage: { src: C + 'pmo-media-coverage-screenshot.png', alt: "Prime Minister's Office media coverage page screenshot", caption: "Prime Minister's Office (PMO) — Media Coverage Page" },
  items: [
    { source: 'The New Indian Express', title: 'Smart hives, sweet success: 23-year-old engineer transforms the future of beekeeping in Vellore', url: 'https://www.newindianexpress.com/good-news/2026/May/03/smart-hives-sweet-success-23-year-old-engineer-transforms-future-of-beekeeping-in-vellore' },
    { source: 'thebetterindia', title: 'Instagram page post', url: 'https://www.instagram.com/p/DYO8_zQE0qD/' },
    { source: 'X (formerly Twitter)', title: 'Recognition post — Autonomous Beehives', url: 'https://x.com/narhari_amin/status/2051535977055695085' },
    { source: 'Instagram', title: 'Autonomous Beehives — feature reel', url: 'https://www.instagram.com/reel/DYR0QjJz5YV/' },
    { source: 'LinkedIn — IAP India', title: 'Smart hives, sweet success — 23-year-old engineer', url: 'https://www.linkedin.com/posts/iapindia_smart-hives-sweet-success-23-year-old-engineer-activity-7456939616860798976-A0gq' },
    { source: 'LinkedIn — Finperform Limited', title: 'Smart hives, sweet success — 23-year-old engineer', url: 'https://www.linkedin.com/posts/finperform-limited_smart-hives-sweet-success-23-year-old-engineer-activity-7456576840212631552-90x1' },
  ] as MediaItem[],
} as const;

/** Registry of every document image and the section that uses it — for the
 *  build-time usage validator (expected: 36 total, 36 used, 0 unused). */
export const docImageUsage: Record<string, string> = {
  'colan-infotech-id-card.png': 'experience',
  'autonomous-beehives-pcb-design-screen.png': 'capstone',
  'autonomous-beehives-pcb-design-laptop.png': 'capstone',
  'autonomous-beehives-pcb-layout.png': 'capstone',
  'autonomous-beehives-assembled-sensor-board.png': 'capstone',
  'autonomous-beehives-mobile-register-screen.jpeg': 'capstone',
  'autonomous-beehives-field-installation.jpeg': 'capstone',
  'autonomous-beehives-system-architecture.png': 'capstone',
  'autonomous-beehives-field-team.jpeg': 'capstone',
  'autonomous-beehives-rohit-field.jpeg': 'capstone',
  'autonomous-beehives-bee-counter-device.jpeg': 'capstone',
  'autonomous-beehives-bee-traffic-sensor-a.jpeg': 'capstone',
  'autonomous-beehives-bee-traffic-sensor-b.png': 'capstone',
  'autonomous-beehives-drone-tree-field.jpeg': 'capstone',
  'autonomous-beehives-drone-apiary.png': 'capstone',
  'autonomous-beehives-drone-operator.jpeg': 'capstone',
  'autonomous-beehives-drone-field-overview.jpeg': 'capstone',
  'prism-grant-order-page-1.png': 'achievements',
  'prism-grant-order-page-2.png': 'achievements',
  'prism-grant-rohit-office.jpeg': 'achievements',
  'vit-prism-congratulations.png': 'achievements',
  'dsir-office-recognition.jpeg': 'achievements',
  'technology-bhawan-recognition.jpeg': 'achievements',
  'vit-social-prism-post.png': 'achievements',
  'innovation-award-stage.jpeg': 'achievements',
  'innovation-award-portrait.jpeg': 'achievements',
  'carbon-management-a-plus-social.png': 'achievements',
  'carbon-management-certificate-award.jpeg': 'achievements',
  'carbon-management-event-banner.jpeg': 'achievements',
  'carbon-management-linkedin-endorsement.png': 'achievements',
  'liver-cancer-research-paper-first-page.png': 'publications',
  'ai-impact-summit-lotus.jpeg': 'summit',
  'ai-impact-summit-india-flag.jpeg': 'summit',
  'ai-impact-summit-handshake.jpeg': 'summit',
  'ai-impact-summit-wall.jpeg': 'summit',
  'ai-impact-summit-panel.jpeg': 'summit',
  'pmo-media-coverage-screenshot.png': 'media',
};
